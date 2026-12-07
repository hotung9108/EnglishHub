$ErrorActionPreference = 'Stop'
$repoRoot = (Resolve-Path (Join-Path $PSScriptRoot '../../..')).Path
$outputDir = Join-Path $repoRoot 'test/selenium/reports/testing-docker-20261121'
New-Item -ItemType Directory -Force -Path $outputDir | Out-Null
$sourceDir = Join-Path $outputDir 'source'
New-Item -ItemType Directory -Force -Path $sourceDir | Out-Null
$archivePath = Join-Path $outputDir 'staging-backend.tar'
$sourceSha = '8252cd6f5f5e85c1847d21a3cc6c4e66200eb33c'
git -C $repoRoot archive --format=tar -o $archivePath $sourceSha backend
if ($LASTEXITCODE -ne 0) { throw 'Cannot archive exact staging revision' }
tar -xf $archivePath -C $sourceDir
if ($LASTEXITCODE -ne 0) { throw 'Cannot extract staging snapshot' }
$builderName = 'qa-ops47-20261121-' + [DateTimeOffset]::UtcNow.ToUnixTimeSeconds()
$result = [ordered]@{ startedAt = [DateTimeOffset]::UtcNow.ToString('o'); sourceSha = $sourceSha; builder = $builderName; method = 'Cold isolated BuildKit builder; warm build after source-only Java comment, identical dependencies'; runs = @() }
try {
    docker buildx create --name $builderName --driver docker-container
    if ($LASTEXITCODE -ne 0) { throw 'Cannot create isolated builder' }
    foreach ($phase in @('cold','warm-source-change')) {
        if ($phase -eq 'warm-source-change') {
            $javaFiles = @(Get-ChildItem -LiteralPath (Join-Path $sourceDir 'backend/src/main/java') -Filter '*.java' -File -Recurse)
            if ($javaFiles.Count -eq 0) { throw 'No Java source for controlled source-only change' }
            [System.IO.File]::AppendAllText($javaFiles[0].FullName, "`n// Isolated QA cache benchmark: source-only change.`n", [System.Text.UTF8Encoding]::new($false))
        }
        $stopwatch = [Diagnostics.Stopwatch]::StartNew()
        $logPath = Join-Path $outputDir ($phase + '.log')
        $previousPreference = $ErrorActionPreference
        $ErrorActionPreference = 'Continue'
        & docker buildx build --builder $builderName --progress=plain --output=type=cacheonly (Join-Path $sourceDir 'backend') 2>&1 | Tee-Object -FilePath $logPath
        $buildExitCode = $LASTEXITCODE
        $ErrorActionPreference = $previousPreference
        $stopwatch.Stop()
        $result.runs += [ordered]@{ phase = $phase; elapsedSeconds = [Math]::Round($stopwatch.Elapsed.TotalSeconds,2); exitCode = $buildExitCode; log = [System.IO.Path]::GetFileName($logPath) }
        $result | ConvertTo-Json -Depth 8 | Set-Content -LiteralPath (Join-Path $outputDir 'summary.json') -Encoding UTF8
        if ($buildExitCode -ne 0) { throw ('Build failed in phase ' + $phase) }
    }
    $result.reductionPercent = [Math]::Round(100 * (1 - $result.runs[1].elapsedSeconds / $result.runs[0].elapsedSeconds),2)
    $result.status = if ($result.reductionPercent -ge 60) { 'PASSED_LOCAL_PERFORMANCE' } else { 'FAILED_LOCAL_PERFORMANCE' }
} catch {
    $result.status = 'BLOCKED_BUILD_ENVIRONMENT'
    $result.error = $_.Exception.Message
} finally {
    docker buildx rm $builderName
    $result.builderCleanupExitCode = $LASTEXITCODE
    $result.finishedAt = [DateTimeOffset]::UtcNow.ToString('o')
    $result | ConvertTo-Json -Depth 8 | Set-Content -LiteralPath (Join-Path $outputDir 'summary.json') -Encoding UTF8
    Write-Output ($result | ConvertTo-Json -Depth 8)
}

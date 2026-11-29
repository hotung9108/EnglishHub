$ErrorActionPreference = 'Stop'
$utf8 = New-Object System.Text.UTF8Encoding($false)
$payloads = Get-Content -Raw -LiteralPath (Join-Path $PSScriptRoot 'SYNC_GITHUB_PAYLOADS.json') -Encoding UTF8 | ConvertFrom-Json
$auditPath = Join-Path $PSScriptRoot 'SYNC_GITHUB.json'
$audit = @()
if (Test-Path -LiteralPath $auditPath) { $audit = @(Get-Content -Raw -LiteralPath $auditPath -Encoding UTF8 | ConvertFrom-Json) }
foreach ($item in $payloads) {
    if (@($audit | Where-Object { $_.number -eq $item.number -and $_.complete }).Count -gt 0) { continue }
    $entry = $audit | Where-Object { $_.number -eq $item.number } | Select-Object -First 1
    if (-not $entry) {
        $entry = [pscustomobject]@{number=$item.number; task=$item.task; requestedClose=$item.close; commentUrl=$null; commentId=$null; state=$null; complete=$false}
        $audit += $entry
    }
    if (-not $entry.commentId) {
        $requestPath = Join-Path $PSScriptRoot ('sync-comment-' + $item.number + '.json')
        [IO.File]::WriteAllText($requestPath, (@{body=$item.body} | ConvertTo-Json -Depth 10 -Compress), $utf8)
        $response = & gh api ('repos/hotung9108/EnglishHub/issues/' + $item.number + '/comments') --method POST --input $requestPath
        if ($LASTEXITCODE -ne 0) { throw ('Comment failed: ' + $item.number) }
        $comment = ($response -join "`n") | ConvertFrom-Json
        $entry.commentUrl = $comment.html_url
        $entry.commentId = $comment.id
        [IO.File]::WriteAllText($auditPath, (ConvertTo-Json -InputObject @($audit) -Depth 15), $utf8)
    }
    if ($item.close) {
        $statePath = Join-Path $PSScriptRoot 'sync-close-request.json'
        [IO.File]::WriteAllText($statePath, '{"state":"closed","state_reason":"completed"}', $utf8)
        $response = & gh api ('repos/hotung9108/EnglishHub/issues/' + $item.number) --method PATCH --input $statePath
        if ($LASTEXITCODE -ne 0) { throw ('Close failed: ' + $item.number) }
    } else {
        $response = & gh api ('repos/hotung9108/EnglishHub/issues/' + $item.number)
        if ($LASTEXITCODE -ne 0) { throw ('Read failed: ' + $item.number) }
    }
    $issue = ($response -join "`n") | ConvertFrom-Json
    $entry.state = $issue.state
    if ($item.close -and $entry.state -ne 'closed') { throw ('Issue was not closed: ' + $item.number) }
    $entry.complete = $true
    [IO.File]::WriteAllText($auditPath, (ConvertTo-Json -InputObject @($audit) -Depth 15), $utf8)
    Write-Output ('Issue #' + $item.number + ': ' + $entry.state + ', comment ' + $entry.commentId)
}

param(
  [Parameter(Mandatory=$true)][ValidateSet('pc','tablet','mobile')][string]$Device,
  [string]$Selection,
  [switch]$Journeys,
  [Parameter(Mandatory=$true)][ValidatePattern('^[a-z0-9-]+$')][string]$Label
)
$ErrorActionPreference = 'Stop'
$captureLiveWorkers = @(Get-CimInstance Win32_Process -Filter "name = 'node.exe'" | Where-Object { $_.CommandLine -match 'test[\\/]selenium[\\/]tools[\\/]capture-35uc\.mjs' })
if ($captureLiveWorkers.Count -gt 0) { throw 'A campaign browser worker is still live. Verify its process and finish or stop it at a case boundary before starting another worker.' }
$captureRepo = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../../..'))
$captureRoot = Join-Path $captureRepo 'production_artifacts/test_reports/UC35_VISUAL_REVIEW_20261203'
$captureJobs = Join-Path $captureRoot 'jobs'
New-Item -ItemType Directory -Path $captureJobs -Force | Out-Null
$captureArgs = @('test/selenium/tools/capture-35uc.mjs', "--device=$Device")
if ($Journeys) { $captureArgs += '--journeys' }
if ($Selection) {
  $captureSelectionPath = [IO.Path]::GetFullPath((Join-Path $captureRepo $Selection))
  if (-not $captureSelectionPath.StartsWith($captureRoot + [IO.Path]::DirectorySeparatorChar, [StringComparison]::OrdinalIgnoreCase)) { throw 'Selection must be inside this campaign' }
  $captureIds = @(Get-Content -LiteralPath $captureSelectionPath -Raw -Encoding UTF8 | ConvertFrom-Json)
  if ($captureIds.Count -eq 0 -or @($captureIds | Where-Object { $_ -notmatch '^[A-Z0-9_]+$' }).Count -gt 0) { throw 'Invalid case selection' }
  $captureArgs += "--cases-from=$Selection"
}
$captureStamp = [DateTime]::UtcNow.ToString('yyyyMMdd-HHmmss-fff')
$captureLog = Join-Path $captureJobs "$Label-$captureStamp.stdout.log"
$captureErrorLog = Join-Path $captureJobs "$Label-$captureStamp.stderr.log"
$captureNode = (Get-Command node -ErrorAction Stop).Source
$captureWorker = Start-Process -FilePath $captureNode -ArgumentList $captureArgs -WorkingDirectory $captureRepo -WindowStyle Hidden -RedirectStandardOutput $captureLog -RedirectStandardError $captureErrorLog -PassThru
$captureReceipt = [ordered]@{ requestedAt=[DateTime]::UtcNow.ToString('o'); label=$Label; pid=$captureWorker.Id; device=$Device; arguments=$captureArgs; stdout=$captureLog; stderr=$captureErrorLog; note='Launch request only. Verify the PID/start time and output before inferring progress or completion.' }
$captureReceiptPath = Join-Path $captureJobs "$Label-$captureStamp.json"
$captureReceipt | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath $captureReceiptPath -Encoding UTF8
$captureReceipt | ConvertTo-Json -Depth 5 -Compress

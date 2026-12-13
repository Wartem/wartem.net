$ErrorActionPreference = "Stop"

$repoRoot = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$destination = Join-Path $repoRoot "onroad"
$stageRoot = Join-Path $repoRoot ".onroad-stage-$([guid]::NewGuid().ToString('N'))"
$stageGame = Join-Path $stageRoot "onroad"
$backup = Join-Path $stageRoot "previous-onroad"
$remoteHost = "192.168.68.201"
$remoteProject = "/home/wartem/erik-on-the-road"
$remoteBuild = "/tmp/erik-on-the-road-onroad-dist"

function Set-TextReplacement([string] $Path, [string] $Old, [string] $New, [int] $ExpectedCount = 1) {
  $text = [System.IO.File]::ReadAllText($Path)
  $count = [regex]::Matches($text, [regex]::Escape($Old)).Count
  if ($count -ne $ExpectedCount) {
    throw "Expected $ExpectedCount occurrence(s) of '$Old' in $Path; found $count. No site files were replaced."
  }
  $text = $text.Replace($Old, $New)
  [System.IO.File]::WriteAllText($Path, $text, [System.Text.UTF8Encoding]::new($false))
}

try {
  New-Item -ItemType Directory -Path $stageGame -Force | Out-Null

  & ssh $remoteHost "cd $remoteProject && npm run build -- --base=/onroad/ --outDir=$remoteBuild --emptyOutDir"
  if ($LASTEXITCODE -ne 0) { throw "The game build failed on $remoteHost." }

  & scp -r "${remoteHost}:$remoteBuild/*" $stageGame
  if ($LASTEXITCODE -ne 0) { throw "Could not copy the web build from $remoteHost." }

  $bundle = @(Get-ChildItem -LiteralPath (Join-Path $stageGame "assets") -Filter "index-*.js" -File)
  if ($bundle.Count -ne 1) { throw "Expected one main JavaScript bundle; found $($bundle.Count). No site files were replaced." }
  Set-TextReplacement $bundle[0].FullName 'location.pathname.startsWith("/ratt")' 'location.pathname.startsWith("/onroad/ratt")' 2

  $comparisonPage = Join-Path $stageGame "grafik.html"
  $replacements = [ordered]@{
    'href="/icon.svg"' = 'href="/onroad/icon.svg"'
    'src="/jamfor.js"' = 'src="/onroad/jamfor.js"'
    'href="/"' = 'href="/onroad/"'
    'src="/efter-' = 'src="/onroad/efter-'
    'src="/fore-' = 'src="/onroad/fore-'
    'href="/g9-ultra.jpg"' = 'href="/onroad/g9-ultra.jpg"'
    'href="/g9-forare.jpg"' = 'href="/onroad/g9-forare.jpg"'
  }
  foreach ($old in $replacements.Keys) {
    Set-TextReplacement $comparisonPage $old $replacements[$old]
  }

  $comparisonScript = Join-Path $stageGame "jamfor.js"
  Set-TextReplacement $comparisonScript "src='/efter-" "src='/onroad/efter-"
  Set-TextReplacement $comparisonScript "src='/fore-" "src='/onroad/fore-"

  New-Item -ItemType Directory -Path (Join-Path $stageGame "ratt") -Force | Out-Null
  Copy-Item -LiteralPath (Join-Path $stageGame "index.html") -Destination (Join-Path $stageGame "ratt\index.html")
  New-Item -ItemType Directory -Path (Join-Path $stageGame "grafik") -Force | Out-Null
  Copy-Item -LiteralPath $comparisonPage -Destination (Join-Path $stageGame "grafik\index.html")

  if (Test-Path -LiteralPath $destination) {
    Move-Item -LiteralPath $destination -Destination $backup
  }
  try {
    Move-Item -LiteralPath $stageGame -Destination $destination
  }
  catch {
    if (Test-Path -LiteralPath $backup) {
      Move-Item -LiteralPath $backup -Destination $destination
    }
    throw
  }
  if (Test-Path -LiteralPath $backup) {
    $resolvedBackup = [System.IO.Path]::GetFullPath($backup)
    $repoPrefix = [System.IO.Path]::GetFullPath($repoRoot) + [System.IO.Path]::DirectorySeparatorChar
    if (-not $resolvedBackup.StartsWith($repoPrefix, [System.StringComparison]::OrdinalIgnoreCase)) {
      throw "Refusing to remove a backup outside the repository."
    }
    Remove-Item -LiteralPath $backup -Recurse -Force
  }

  $bytes = (Get-ChildItem -LiteralPath $destination -File -Recurse | Measure-Object -Property Length -Sum).Sum
  Write-Host ("Updated onroad/ with {0:N1} MiB of static game files." -f ($bytes / 1MB))
  Write-Host "Review the changes, then commit and push to publish through GitHub."
}
finally {
  if (Test-Path -LiteralPath $stageRoot) {
    $resolvedStage = [System.IO.Path]::GetFullPath($stageRoot)
    $repoPrefix = [System.IO.Path]::GetFullPath($repoRoot) + [System.IO.Path]::DirectorySeparatorChar
    if ($resolvedStage.StartsWith($repoPrefix, [System.StringComparison]::OrdinalIgnoreCase)) {
      Remove-Item -LiteralPath $stageRoot -Recurse -Force
    }
  }
}

param(
    [string]$BackupDir = "backup-site-antigo"
)

$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$backupPath = Join-Path $projectRoot $BackupDir

if (-not (Test-Path (Join-Path $backupPath "index.html"))) {
    Write-Error "Backup nao encontrado em $backupPath (falta index.html)."
    exit 1
}

Write-Output "=== Restaurando site antigo a partir de $backupPath ==="
& (Join-Path $PSScriptRoot "deploy-ftp.ps1") -SourceDir $BackupDir -IncludeWebConfig
Write-Output "=== Rollback concluido! O site antigo (index.html + web.config) foi restaurado. ==="

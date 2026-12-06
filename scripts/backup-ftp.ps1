param(
    [string]$BackupDir = "backup-site-antigo"
)

$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$credFile = Join-Path $projectRoot "ftp-credenciais.txt"
$destRoot = Join-Path $projectRoot $BackupDir

if (-not (Test-Path $credFile)) {
    Write-Error "Arquivo ftp-credenciais.txt nao encontrado em $credFile"
    exit 1
}

$cfg = @{}
foreach ($line in (Get-Content -Path $credFile -Encoding UTF8)) {
    if ($line -match '^\s*([^:]+?)\s*:\s*(.*)$') {
        $cfg[$matches[1].Trim()] = $matches[2].Trim()
    }
}

$ftpHost = $cfg['Servidor (Host)']
$port = if ($cfg['Porta']) { $cfg['Porta'] } else { '21' }
$user = $cfg['Usuário']
$pass = $cfg['Senha']
$useSsl = ($cfg['Protocolo'] -match 'ftps')

[System.Net.ServicePointManager]::ServerCertificateValidationCallback = { $true }

function New-FtpRequest {
    param([string]$RemotePath, [string]$Method)
    $uri = "ftp://${ftpHost}:${port}${RemotePath}"
    $req = [System.Net.FtpWebRequest]::Create($uri)
    $req.Method = $Method
    $req.Credentials = New-Object System.Net.NetworkCredential($user, $pass)
    $req.UsePassive = $true
    $req.UseBinary = $true
    $req.KeepAlive = $false
    $req.EnableSsl = $useSsl
    $req.Timeout = 30000
    return $req
}

function Get-FtpEntries {
    param([string]$RemoteDir)
    $path = if ($RemoteDir.EndsWith('/')) { $RemoteDir } else { "$RemoteDir/" }
    $req = New-FtpRequest -RemotePath $path -Method ([System.Net.WebRequestMethods+Ftp]::ListDirectoryDetails)
    $resp = $req.GetResponse()
    try {
        $reader = New-Object System.IO.StreamReader($resp.GetResponseStream())
        $raw = $reader.ReadToEnd()
        $reader.Close()
    } finally {
        $resp.Close()
    }
    $items = @()
    foreach ($line in ($raw -split "`r?`n")) {
        $t = $line.Trim()
        if (-not $t) { continue }
        # IIS format: MM-DD-YY  HH:MMAM  <DIR>  Name  OR  MM-DD-YY  HH:MMAM  12345  Name
        if ($t -match '^\d{2}-\d{2}-\d{2}\s+\d{2}:\d{2}[AP]M\s+(<DIR>|\d+)\s+(.+)$') {
            $isDir = ($matches[1] -eq '<DIR>')
            $name = $matches[2].Trim()
            if ($name -notin @('.', '..')) {
                $items += [PSCustomObject]@{ Name = $name; IsDir = $isDir }
            }
        }
    }
    return $items
}

function Save-FtpFile {
    param([string]$RemotePath, [string]$LocalPath)
    $parent = Split-Path -Parent $LocalPath
    if (-not (Test-Path $parent)) {
        New-Item -ItemType Directory -Path $parent -Force | Out-Null
    }
    $req = New-FtpRequest -RemotePath $RemotePath -Method ([System.Net.WebRequestMethods+Ftp]::DownloadFile)
    $resp = $req.GetResponse()
    try {
        $inStream = $resp.GetResponseStream()
        $outStream = [System.IO.File]::Create($LocalPath)
        try {
            $inStream.CopyTo($outStream)
        } finally {
            $outStream.Close()
            $inStream.Close()
        }
    } finally {
        $resp.Close()
    }
}

function Sync-RemoteDirDown {
    param([string]$RemoteDir, [string]$LocalDir, [string[]]$ExcludeDirs)
    if (-not (Test-Path $LocalDir)) {
        New-Item -ItemType Directory -Path $LocalDir -Force | Out-Null
    }
    $entries = Get-FtpEntries -RemoteDir $RemoteDir
    foreach ($entry in $entries) {
        $rPath = if ($RemoteDir -eq '/') { "/$($entry.Name)" } else { "$RemoteDir/$($entry.Name)" }
        $lPath = Join-Path $LocalDir $entry.Name
        if ($entry.IsDir) {
            if ($RemoteDir -eq '/' -and $entry.Name -in $ExcludeDirs) {
                Write-Output "[IGNORADO] Pasta protegida do servidor: $rPath"
                continue
            }
            Write-Output "[PASTA] $rPath"
            Sync-RemoteDirDown -RemoteDir $rPath -LocalDir $lPath -ExcludeDirs @()
        } else {
            Write-Output "[BAIXANDO] $rPath -> $lPath"
            Save-FtpFile -RemotePath $rPath -LocalPath $lPath
        }
    }
}

Write-Output "=== Iniciando backup do site atual para $destRoot ==="
Sync-RemoteDirDown -RemoteDir "/" -LocalDir $destRoot -ExcludeDirs @('IdeasForApi', 'App_Data')
Write-Output "=== Backup concluido com sucesso! ==="

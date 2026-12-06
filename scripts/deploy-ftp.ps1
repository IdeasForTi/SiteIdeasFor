param(
    [string]$SourceDir = "out",
    [switch]$IncludeWebConfig
)

$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$credFile = Join-Path $projectRoot "ftp-credenciais.txt"
$localRoot = Join-Path $projectRoot $SourceDir

if (-not (Test-Path $credFile)) {
    Write-Error "Arquivo ftp-credenciais.txt nao encontrado em $credFile"
    exit 1
}

if (-not (Test-Path (Join-Path $localRoot "index.html"))) {
    Write-Error "Build estatico nao encontrado em $localRoot. Execute 'npm run build' primeiro."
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

# Pastas e arquivos do servidor que NUNCA podem ser sobrescritos pelo deploy do site
$protectedRootNames = @('IdeasForApi', 'App_Data', '.user.ini')
if (-not $IncludeWebConfig) {
    $protectedRootNames += 'web.config'
}

[System.Net.ServicePointManager]::ServerCertificateValidationCallback = { $true }

function New-FtpRequest {
    param([string]$RemotePath, [string]$Method)
    $encodedPath = ($RemotePath -split '/' | ForEach-Object { [System.Uri]::EscapeDataString($_) }) -join '/'
    $uri = "ftp://${ftpHost}:${port}${encodedPath}"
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

function Ensure-RemoteDir {
    param([string]$RemoteDir)
    $req = New-FtpRequest -RemotePath $RemoteDir -Method ([System.Net.WebRequestMethods+Ftp]::MakeDirectory)
    try {
        $resp = $req.GetResponse()
        $resp.Close()
        Write-Output "[CRIADO DIR] $RemoteDir"
    } catch [System.Net.WebException] {
        $ftpResp = $_.Exception.Response -as [System.Net.FtpWebResponse]
        if ($ftpResp -and $ftpResp.StatusCode -eq [System.Net.FtpStatusCode]::ActionNotTakenFileUnavailable) {
            # Diretorio ja existe (550)
            return
        }
        throw
    }
}

function Upload-FtpFile {
    param([string]$LocalFile, [string]$RemotePath)
    $bytes = [System.IO.File]::ReadAllBytes($LocalFile)
    $maxAttempts = 3
    for ($attempt = 1; $attempt -le $maxAttempts; $attempt++) {
        try {
            $req = New-FtpRequest -RemotePath $RemotePath -Method ([System.Net.WebRequestMethods+Ftp]::UploadFile)
            $req.ContentLength = $bytes.Length
            $stream = $req.GetRequestStream()
            try {
                $stream.Write($bytes, 0, $bytes.Length)
            } finally {
                $stream.Close()
            }
            $resp = $req.GetResponse()
            $resp.Close()
            return
        } catch {
            if ($attempt -eq $maxAttempts) { throw }
            Write-Output "[RETRY $attempt/$maxAttempts] $RemotePath : $($_.Exception.Message)"
            Start-Sleep -Seconds 2
        }
    }
}

Write-Output "=== Publicando $localRoot em ftp://${ftpHost}:${port}/ (FTPS=$useSsl) ==="

# 1. Criar todos os diretorios primeiro (em ordem de profundidade)
$dirs = Get-ChildItem -Path $localRoot -Directory -Recurse | Sort-Object { $_.FullName.Length }
foreach ($d in $dirs) {
    $rel = $d.FullName.Substring($localRoot.Length).Replace('\', '/').TrimStart('/')
    $topName = ($rel -split '/')[0]
    if ($topName -in $protectedRootNames) {
        Write-Output "[PROTEGIDO] Pulando pasta: /$rel"
        continue
    }
    Ensure-RemoteDir -RemoteDir "/$rel"
}

# 2. Enviar todos os arquivos
$files = Get-ChildItem -Path $localRoot -File -Recurse | Sort-Object FullName
$count = 0
$totalBytes = 0
foreach ($f in $files) {
    $rel = $f.FullName.Substring($localRoot.Length).Replace('\', '/').TrimStart('/')
    $topName = ($rel -split '/')[0]
    if ($topName -in $protectedRootNames) {
        Write-Output "[PROTEGIDO] Pulando arquivo: /$rel"
        continue
    }
    Upload-FtpFile -LocalFile $f.FullName -RemotePath "/$rel"
    $count++
    $totalBytes += $f.Length
    Write-Output "[OK $count/$($files.Count)] /$rel ($($f.Length) bytes)"
}

Write-Output "=== Deploy concluido: $count arquivos enviados ($([math]::Round($totalBytes / 1KB, 1)) KB) ==="

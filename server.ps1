# server.ps1 - Lightweight Localhost Web Server for Hotel Guest Management System
param(
    [int]$Port = 8080
)

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $scriptDir

$ip = [System.Net.IPAddress]::Loopback
$listener = New-Object System.Net.Sockets.TcpListener($ip, $Port)
$listener.Start()

$url = "http://localhost:$Port"
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host " HOTEL GUEST MANAGEMENT SYSTEM - LOCALHOST WEB SERVER" -ForegroundColor Yellow
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host " Server running at: " -NoNewline
Write-Host "$url" -ForegroundColor Green
Write-Host " Root Directory:    $scriptDir"
Write-Host " Press Ctrl + C to stop the server." -ForegroundColor DarkGray
Write-Host "------------------------------------------------------------" -ForegroundColor DarkGray

try { Start-Process $url } catch {}

function Get-MimeType($extension) {
    switch ($extension.ToLower()) {
        ".html" { return "text/html; charset=utf-8" }
        ".htm"  { return "text/html; charset=utf-8" }
        ".css"  { return "text/css; charset=utf-8" }
        ".js"   { return "application/javascript; charset=utf-8" }
        ".json" { return "application/json; charset=utf-8" }
        ".png"  { return "image/png" }
        ".jpg"  { return "image/jpeg" }
        ".jpeg" { return "image/jpeg" }
        ".svg"  { return "image/svg+xml" }
        ".ico"  { return "image/x-icon" }
        ".txt"  { return "text/plain; charset=utf-8" }
        default { return "application/octet-stream" }
    }
}

try {
    while ($true) {
        $client = $listener.AcceptTcpClient()
        try {
            $stream = $client.GetStream()
            $reader = New-Object System.IO.StreamReader($stream)
            
            $requestLine = $reader.ReadLine()
            if (-not $requestLine) {
                continue
            }

            # Consume remaining headers
            while ($line = $reader.ReadLine()) {
                if ($line.Trim() -eq "") { break }
            }

            $parts = $requestLine -split " "
            if ($parts.Length -lt 2) {
                continue
            }

            $rawPath = $parts[1]
            $cleanPath = $rawPath.Split("?")[0]
            if ($cleanPath -eq "/" -or $cleanPath -eq "") {
                $cleanPath = "/index.html"
            }

            $filePath = Join-Path $scriptDir ($cleanPath.TrimStart("/").Replace("/", "\"))
            
            if (Test-Path $filePath -PathType Leaf) {
                $bytes = [System.IO.File]::ReadAllBytes($filePath)
                $ext = [System.IO.Path]::GetExtension($filePath)
                $mime = Get-MimeType $ext

                $header = "HTTP/1.1 200 OK`r`n" +
                          "Content-Type: $mime`r`n" +
                          "Content-Length: $($bytes.Length)`r`n" +
                          "Access-Control-Allow-Origin: *`r`n" +
                          "Connection: close`r`n`r`n"

                $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($header)
                $stream.Write($headerBytes, 0, $headerBytes.Length)
                $stream.Write($bytes, 0, $bytes.Length)
                Write-Host "[200 OK] $cleanPath" -ForegroundColor Green
            } else {
                $body = "<html><body><h1>404 Not Found</h1><p>File $cleanPath not found.</p></body></html>"
                $bodyBytes = [System.Text.Encoding]::UTF8.GetBytes($body)
                $header = "HTTP/1.1 404 Not Found`r`n" +
                          "Content-Type: text/html; charset=utf-8`r`n" +
                          "Content-Length: $($bodyBytes.Length)`r`n" +
                          "Connection: close`r`n`r`n"

                $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($header)
                $stream.Write($headerBytes, 0, $headerBytes.Length)
                $stream.Write($bodyBytes, 0, $bodyBytes.Length)
                Write-Host "[404 Not Found] $cleanPath" -ForegroundColor Red
            }

            $stream.Flush()
        } catch {
            # Ignore transient socket drops
        } finally {
            $client.Close()
        }
    }
}
finally {
    $listener.Stop()
    Write-Host "`nServer stopped." -ForegroundColor Yellow
}

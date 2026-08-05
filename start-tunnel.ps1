# Brand Essence — Cloudflare quick tunnel for the local dev server.
#
# Why this script: cloudflared defaults to the QUIC protocol (UDP 443/7844).
# When the network blocks or throttles UDP you get:
#   ERR Failed to dial a quic connection ... "handshake did not complete in time"
# Forcing HTTP/2 (which runs over TCP 443) avoids that entirely. We also pin the
# edge to IPv4, which sidesteps broken/partial IPv6 paths.
#
# Usage (run in its own shell, with `npm run dev` already running separately):
#   powershell -ExecutionPolicy Bypass -File .\start-tunnel.ps1
# Optional: pass a different port ->  .\start-tunnel.ps1 -Port 5173

param(
  [int]$Port = 5173
)

$ErrorActionPreference = "Stop"

# Resolve cloudflared (PATH first, then the default installer location).
$cf = (Get-Command cloudflared -ErrorAction SilentlyContinue).Source
if (-not $cf) { $cf = "C:\Program Files (x86)\cloudflared\cloudflared.exe" }
if (-not (Test-Path $cf)) {
  Write-Error "cloudflared not found. Install it or add it to PATH."
  exit 1
}

Write-Host "Starting Cloudflare tunnel -> http://localhost:$Port (HTTP/2, IPv4)" -ForegroundColor Cyan

& $cf tunnel `
  --url "http://localhost:$Port" `
  --protocol http2 `
  --edge-ip-version 4 `
  --no-autoupdate

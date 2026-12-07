$photoExtensions = @(".jpg", ".jpeg", ".png", ".webp", ".gif")
$audioExtensions = @(".mp3", ".wav", ".ogg", ".m4a")

if (!(Test-Path ".\captions.json")) {
  '{}' | Set-Content ".\captions.json" -Encoding utf8
}

try {
  $captionData = Get-Content ".\captions.json" -Raw | ConvertFrom-Json
} catch {
  Write-Error "captions.json mein JSON format issue hai. File ko check karo."
  exit 1
}

$photos = @(
  Get-ChildItem ".\assets\photos" -File -ErrorAction SilentlyContinue | Sort-Object Name |
    Where-Object { $photoExtensions -contains $_.Extension.ToLowerInvariant() } |
    ForEach-Object {
      $captionProperty = $captionData.PSObject.Properties[$_.Name]
      $caption = ""
      if ($captionProperty) { $caption = [string]$captionProperty.Value }
      
      [pscustomobject]@{
        src = "assets/photos/" + [uri]::EscapeDataString($_.Name)
        caption = $caption
      }
    }
)

$songs = @(
  Get-ChildItem ".\assets\music" -File -ErrorAction SilentlyContinue |
    Where-Object { $audioExtensions -contains $_.Extension.ToLowerInvariant() } |
    Sort-Object Name |
    ForEach-Object {
      [pscustomobject]@{
        src = "assets/music/" + [uri]::EscapeDataString($_.Name)
        title = [io.path]::GetFileNameWithoutExtension($_.Name)
      }
    }
)

$data = @{ photos = $photos; songs = $songs } | ConvertTo-Json -Depth 5 -Compress
Set-Content ".\media-gallery.js" -Value "window.MEMORIES = $data;" -Encoding utf8
Write-Host "Photos, captions and songs list updated."



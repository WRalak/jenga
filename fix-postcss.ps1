Write-Host "Fixing PostCSS configuration..." -ForegroundColor Green

# Fix for Tailwind CSS v3
@'
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  }
}
'@ | Out-File -FilePath postcss.config.js -Encoding UTF8

Write-Host "PostCSS config updated for Tailwind CSS v3!" -ForegroundColor Green

# Also update globals.css for v3
@'
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --foreground-rgb: 0, 0, 0;
  --background-rgb: 255, 255, 255;
}

body {
  color: rgb(var(--foreground-rgb));
  background: rgb(var(--background-rgb));
  margin: 0;
  padding: 0;
}
'@ | Out-File -FilePath src/app/globals.css -Encoding UTF8

Write-Host "Clearing cache..." -ForegroundColor Yellow
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue

Write-Host "`nRestart your dev server: npm run dev" -ForegroundColor Cyan
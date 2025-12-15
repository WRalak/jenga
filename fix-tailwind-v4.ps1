Write-Host "Installing Tailwind CSS v4 requirements..." -ForegroundColor Green

# Install required package
npm install @tailwindcss/postcss

Write-Host "Updating configuration files..." -ForegroundColor Yellow

# Ensure postcss.config.js is correct for v4
@'
module.exports = {
  plugins: {
    '@tailwindcss/postcss': {},
    'autoprefixer': {},
  }
}
'@ | Out-File -FilePath postcss.config.js -Encoding UTF8

# Ensure globals.css uses v4 syntax
@'
@import "tailwindcss";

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
Remove-Item -Recurse -Force node_modules/.cache -ErrorAction SilentlyContinue

Write-Host "`nTailwind CSS v4 setup complete!" -ForegroundColor Green
Write-Host "Restart your dev server: npm run dev" -ForegroundColor Cyan
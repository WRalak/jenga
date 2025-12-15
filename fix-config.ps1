# Fix all configuration files
Write-Host "Fixing configuration files..." -ForegroundColor Green

# Fix postcss.config.js
Write-Host "Updating postcss.config.js..." -ForegroundColor Yellow
@'
/** @type {import('postcss').ProcessOptions} */
module.exports = {
  plugins: {
    '@tailwindcss/postcss': {},
    'autoprefixer': {},
  }
}
'@ | Out-File -FilePath postcss.config.js -Encoding UTF8

# Fix tailwind.config.js
Write-Host "Updating tailwind.config.js..." -ForegroundColor Yellow
@'
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2563eb',
        secondary: '#f59e0b',
      },
    },
  },
  plugins: [],
}
'@ | Out-File -FilePath tailwind.config.js -Encoding UTF8

# Fix globals.css
Write-Host "Updating globals.css..." -ForegroundColor Yellow
@'
@import 'tailwindcss';

body {
  margin: 0;
  padding: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
}
'@ | Out-File -FilePath src/app/globals.css -Encoding UTF8

Write-Host "`nConfiguration files updated!" -ForegroundColor Green
Write-Host "Restarting development server..." -ForegroundColor Cyan

# Restart the dev server
npm run dev
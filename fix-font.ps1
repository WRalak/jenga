# Fix font error script
Write-Host "Fixing Next.js font error..." -ForegroundColor Green

# Fix postcss.config.js
@'
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
'@ | Out-File -FilePath postcss.config.js -Encoding UTF8

# Fix tailwind.config.js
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
        primary: {
          DEFAULT: "#2563eb",
          dark: "#1d4ed8",
          light: "#60a5fa",
        },
        secondary: {
          DEFAULT: "#f59e0b",
          dark: "#d97706",
          light: "#fbbf24",
        },
      },
    },
  },
  plugins: [],
}
'@ | Out-File -FilePath tailwind.config.js -Encoding UTF8

# Fix globals.css
@'
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  margin: 0;
  padding: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif;
}
'@ | Out-File -FilePath src/app/globals.css -Encoding UTF8

Write-Host "Configuration files updated!" -ForegroundColor Green
Write-Host "Clearing cache..." -ForegroundColor Yellow

# Clear cache
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue

Write-Host "Please restart your development server: npm run dev" -ForegroundColor Cyan
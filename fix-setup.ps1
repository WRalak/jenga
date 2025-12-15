# Fix Setup Script for Real Estate Platform
Write-Host "Fixing Real Estate Platform Setup..." -ForegroundColor Green

# Step 1: Clean up
Write-Host "Step 1: Cleaning up..." -ForegroundColor Yellow
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item -Force package-lock.json -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue

# Step 2: Create simplified package.json
Write-Host "Step 2: Creating package.json..." -ForegroundColor Yellow
@'
{
  "name": "real-estate-platform",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "14.1.0",
    "react": "18.2.0",
    "react-dom": "18.2.0",
    "mongoose": "8.0.3",
    "bcryptjs": "2.4.3",
    "jsonwebtoken": "9.0.2"
  },
  "devDependencies": {
    "@types/node": "20.10.5",
    "@types/react": "18.2.45",
    "@types/react-dom": "18.2.18",
    "@types/bcryptjs": "2.4.6",
    "@types/jsonwebtoken": "9.0.5",
    "typescript": "5.3.3",
    "eslint": "8.56.0",
    "eslint-config-next": "14.1.0"
  }
}
'@ | Out-File -FilePath package.json -Encoding UTF8

# Step 3: Install
Write-Host "Step 3: Installing dependencies..." -ForegroundColor Yellow
npm install --legacy-peer-deps

# Step 4: Create minimal files
Write-Host "Step 4: Creating configuration files..." -ForegroundColor Yellow

# Create next.config.js
@'
/** @type {import('next').NextConfig} */
const nextConfig = {}

module.exports = nextConfig
'@ | Out-File -FilePath next.config.js -Encoding UTF8

# Create .env.local
@'
MONGODB_URI=mongodb://localhost:27017/real_estate
NEXTAUTH_SECRET=your-secret-key-change-this-in-production
NEXTAUTH_URL=http://localhost:3000
NEXT_PUBLIC_APP_URL=http://localhost:3000
'@ | Out-File -FilePath .env.local -Encoding UTF8

# Create folder structure
New-Item -ItemType Directory -Force -Path src/app, src/lib, public

# Create layout.tsx
@'
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Real Estate Platform",
  description: "East Africa Real Estate Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
'@ | Out-File -FilePath src/app/layout.tsx -Encoding UTF8

# Create page.tsx
@'
export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-blue-600 mb-4">
          Real Estate Platform
        </h1>
        <p className="text-gray-600 mb-8">
          Welcome to the East Africa Real Estate Platform
        </p>
        <div className="text-green-600 font-semibold">
          ✅ Setup successful! Next.js is working.
        </div>
        <div className="mt-8">
          <p className="text-sm text-gray-500">
            Next step: Add more features gradually
          </p>
        </div>
      </div>
    </div>
  );
}
'@ | Out-File -FilePath src/app/page.tsx -Encoding UTF8

# Create globals.css
@'
body {
  margin: 0;
  padding: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
}
'@ | Out-File -FilePath src/app/globals.css -Encoding UTF8

Write-Host "`nSetup completed successfully!" -ForegroundColor Green
Write-Host "Run 'npm run dev' to start the development server." -ForegroundColor Cyan
Write-Host "The app will be available at: http://localhost:3000" -ForegroundColor Cyan
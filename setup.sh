#!/bin/bash
# ============================================
# StartClaw - One-Command Setup Script
# ============================================
# This script sets up everything needed to run
# StartClaw locally: deps, database, seed data.
#
# Usage: chmod +x setup.sh && ./setup.sh
# ============================================

set -e

echo ""
echo "🦞 StartClaw - Local Development Setup"
echo "======================================="
echo ""

# Check prerequisites
command -v node >/dev/null 2>&1 || { echo "❌ Node.js is required. Install from https://nodejs.org"; exit 1; }
command -v npm >/dev/null 2>&1 || { echo "❌ npm is required. Install Node.js from https://nodejs.org"; exit 1; }

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
  echo "❌ Node.js 18+ is required. You have $(node -v)"
  exit 1
fi

echo "✅ Node.js $(node -v) detected"
echo ""

# Step 1: Install dependencies
echo "📦 Step 1/4: Installing dependencies..."
npm install
echo ""

# Step 2: Set up .env if it doesn't exist
if [ ! -f .env ]; then
  echo "⚙️  Step 2/4: Creating .env from template..."
  cp .env.example .env
  # Generate random secrets
  SECRET=$(openssl rand -base64 32 2>/dev/null || echo "dev-secret-$(date +%s)-change-me")
  JWT_SECRET=$(openssl rand -base64 32 2>/dev/null || echo "dev-jwt-$(date +%s)-change-me")

  if [[ "$OSTYPE" == "darwin"* ]]; then
    sed -i '' "s|generate-with-openssl-rand-base64-32|$SECRET|" .env
    sed -i '' "s|generate-with-openssl-rand-base64-32|$JWT_SECRET|" .env
  else
    sed -i "s|generate-with-openssl-rand-base64-32|$SECRET|" .env
    sed -i "s|generate-with-openssl-rand-base64-32|$JWT_SECRET|" .env
  fi
  echo "   Generated random secrets for NEXTAUTH_SECRET"
else
  echo "⚙️  Step 2/4: .env already exists, skipping..."
fi
echo ""

# Step 3: Generate Prisma client and push schema
echo "🗄️  Step 3/4: Setting up SQLite database..."
npx prisma generate
npx prisma db push
echo ""

# Step 4: Seed the database
echo "🌱 Step 4/4: Seeding database with demo data..."
npx tsx prisma/seed.ts
echo ""

echo "======================================="
echo "🎉 Setup complete! StartClaw is ready."
echo "======================================="
echo ""
echo "🚀 Run the dev server:"
echo "   npm run dev"
echo ""
echo "🌐 Then open: http://localhost:3000"
echo ""
echo "📋 Demo login:"
echo "   Email:    demo@startclaw.com"
echo "   Password: password123"
echo ""
echo "📋 Admin login:"
echo "   Email:    admin@startclaw.com"
echo "   Password: admin123"
echo ""
echo "🛠️  Other useful commands:"
echo "   npm run db:studio   - Browse database in GUI"
echo "   npm run db:reset    - Reset & re-seed database"
echo "   npm run build       - Production build"
echo ""

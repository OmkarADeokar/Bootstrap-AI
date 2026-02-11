#!/bin/bash
# Quick Start Guide - Resource Allocation Dashboard

echo "==================================================="
echo "Resource Allocation Dashboard - Quick Start"
echo "==================================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+ first."
    exit 1
fi

echo "✓ Node.js found: $(node -v)"
echo "✓ npm found: $(npm -v)"
echo ""

# Function to display instructions
show_instructions() {
    echo "==================================================="
    echo "Setup Complete!"
    echo "==================================================="
    echo ""
    echo "To start the application, open TWO terminals:"
    echo ""
    echo "Terminal 1 - Backend Server:"
    echo "  cd server"
    echo "  npm start"
    echo "  # Backend will run on http://localhost:5000"
    echo ""
    echo "Terminal 2 - Frontend Development Server:"
    echo "  npm start"
    echo "  # Frontend will run on http://localhost:3000"
    echo ""
    echo "==================================================="
    echo "Access the Application:"
    echo "==================================================="
    echo "Frontend:        http://localhost:3000"
    echo "Backend API:     http://localhost:5000/api/v1"
    echo "API Health:      http://localhost:5000/api/v1/health"
    echo "Metrics:         http://localhost:5000/api/v1/metrics/dashboard"
    echo ""
    echo "==================================================="
    echo "Documentation:"
    echo "==================================================="
    echo "Setup Instructions:    SETUP.md"
    echo "Integration Status:    INTEGRATION_STATUS.md"
    echo "API Endpoints:         server/schemas/apiEndpoints.md"
    echo "Database Schema:       server/schemas/resourceSchema.js"
    echo ""
}

# Check if dependencies are installed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing frontend dependencies..."
    npm install
fi

if [ ! -d "server/node_modules" ]; then
    echo "📦 Installing backend dependencies..."
    cd server
    npm install
    cd ..
fi

show_instructions

#!/bin/bash

# Start Frontend
echo "Starting ResumeIQ Frontend..."
cd resumeiq-frontend

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "Installing frontend dependencies..."
    npm install
fi

# Start Vite dev server
echo "Starting Vite dev server on http://localhost:5173"
npm run dev

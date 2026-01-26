#!/bin/bash

# Start both frontend and backend concurrently
echo "Starting ResumeIQ - Full Stack Application"
echo "==========================================="

# Make scripts executable
chmod +x start-backend.sh
chmod +x start-frontend.sh

# Function to handle cleanup on exit
cleanup() {
    echo ""
    echo "Shutting down services..."
    kill $BACKEND_PID $FRONTEND_PID 2>/dev/null
    exit 0
}

# Trap CTRL+C and call cleanup
trap cleanup SIGINT SIGTERM

# Start backend in background
echo "Starting backend..."
./start-backend.sh &
BACKEND_PID=$!

# Wait a bit for backend to start
sleep 3

# Start frontend in background
echo "Starting frontend..."
./start-frontend.sh &
FRONTEND_PID=$!

echo ""
echo "==========================================="
echo "Services running:"
echo "  Backend:  http://localhost:8000"
echo "  Frontend: http://localhost:5173"
echo "  API Docs: http://localhost:8000/docs"
echo ""
echo "Press CTRL+C to stop all services"
echo "==========================================="

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID

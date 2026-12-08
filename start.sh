
#!/bin/bash

# AI Study Agent - Startup Script

cd "$(dirname "$0")" || exit 1

echo "=================================="
echo "       AI STUDY AGENT"
echo "=================================="

# 1. Start PostgreSQL
echo "Starting PostgreSQL..."
docker compose up -d db || exit 1

# 2. Find Uvicorn
if [ -x ".venv/bin/uvicorn" ]; then
    UVICORN=".venv/bin/uvicorn"
elif [ -x "venv/bin/uvicorn" ]; then
    UVICORN="venv/bin/uvicorn"
elif command -v uvicorn >/dev/null 2>&1; then
    UVICORN="$(command -v uvicorn)"
else
    echo "Error: Uvicorn not found. Check your Python environment."
    exit 1
fi

# 3. Check frontend
if [ ! -f "frontend/package.json" ]; then
    echo "Error: Frontend package.json not found."
    exit 1
fi

if [ ! -d "frontend/node_modules" ]; then
    echo "Installing frontend dependencies..."
    (cd frontend && npm install) || exit 1
fi

# 4. Start backend
echo "Starting FastAPI backend..."
"$UVICORN" main:app --reload --host 127.0.0.1 --port 8000 > /tmp/study-agent-backend.log 2>&1 &
BACKEND_PID=$!

# 5. Start frontend
echo "Starting React frontend..."
(cd frontend && npm run dev -- --host 127.0.0.1) > /tmp/study-agent-frontend.log 2>&1 &
FRONTEND_PID=$!

# Stop application processes when script exits
cleanup() {
    echo ""
    echo "Stopping AI Study Agent..."
    kill "$BACKEND_PID" "$FRONTEND_PID" 2>/dev/null
    echo "Application processes stopped."
}

trap cleanup EXIT INT TERM

# 6. Display URLs
sleep 3

echo ""
echo "=================================="
echo "       APPLICATION READY"
echo "=================================="
echo "Frontend: http://localhost:5173"
echo "Backend:  http://localhost:8000"
echo "API Docs: http://localhost:8000/docs"
echo ""
echo "Press CTRL+C to stop."
echo "=================================="

open http://localhost:5173

# Display logs
tail -f /tmp/study-agent-backend.log /tmp/study-agent-frontend.log


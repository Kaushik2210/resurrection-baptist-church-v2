@echo off
echo Starting Resurrection Baptist Church Application...

:: Start Backend
start "RBC Server" cmd /k "cd server && npm start"

:: Start Frontend
start "RBC Client" cmd /k "cd client && npm run dev"

echo Application starting...
echo Server: http://localhost:5000
echo Client: http://localhost:5173
pause

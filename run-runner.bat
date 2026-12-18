@echo off
REM Double-click to keep the runner polling the sheet. Close the window to stop.
cd /d "%~dp0"
node runner\runner.js --loop %*
pause

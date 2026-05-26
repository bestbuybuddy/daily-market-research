@echo off
REM ============================================
REM  Daily Market Research - Morning Automation
REM  Runs every day at 8:00 AM via Task Scheduler
REM ============================================

echo [%date% %time%] Starting daily market research...

REM Navigate to your project folder
cd /d "C:\Users\shahe"

REM Run Claude Code with the market research prompt
claude --print "Run the daily trending products market research for today. Find the top 5 trending physical products right now, analyze each one, create the report, and upload it to my Google Drive in the 'Daily Market Research' folder."

echo [%date% %time%] Market research complete!

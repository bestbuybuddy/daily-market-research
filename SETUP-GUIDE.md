# How to Set Up Daily Automation on Windows
## (Windows Task Scheduler Guide)

### What this does
Automatically runs your market research every morning at 8:00 AM
and saves the report to Google Drive — without you doing anything.

---

## Step 1 — Copy the skill to your machine

Copy the entire `daily-market-research` folder to:
```
C:\Users\shahe\claude-skills\daily-market-research\
```

## Step 2 — Add skill to Claude Code config

Open this file in Notepad:
```
C:\Users\shahe\AppData\Roaming\Claude\claude_desktop_config.json
```

Add your skill:
```json
{
  "skills": [
    {
      "path": "C:/Users/shahe/claude-skills/daily-market-research"
    }
  ]
}
```

## Step 3 — Reconnect Google Drive MCP

Go to claude.ai → Settings → Connections → Google Drive → Reconnect

## Step 4 — Set up Windows Task Scheduler

1. Press Windows key, search "Task Scheduler", open it
2. Click "Create Basic Task" on the right side
3. Fill in:
   - Name: Daily Market Research
   - Description: Runs morning product trend research
4. Click Next → choose "Daily"
5. Set start time: 8:00 AM
6. Click Next → choose "Start a program"
7. Browse to your .bat file:
   C:\Users\shahe\claude-skills\daily-market-research\scripts\run-morning-research.bat
8. Click Finish

## Step 5 — Test it manually first

Open Git Bash and run:
```bash
cd "C:\Users\shahe\claude-skills\daily-market-research\scripts"
./run-morning-research.bat
```

Watch Claude Code run the full research and upload to Drive!

## Step 6 — Check your Google Drive

Open drive.google.com and look for:
📁 Daily Market Research
   └── 2026-04-28-trending-products-report.docx

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Claude not found | Run `npm install -g @anthropic-ai/claude-code` |
| Google Drive upload fails | Reconnect Drive MCP on claude.ai |
| Task doesn't run | Check Task Scheduler → right-click task → Run |
| Wrong time | Edit task → Triggers tab → change time |

---

## What happens every morning

```
8:00 AM → Task Scheduler wakes up
8:00 AM → Runs run-morning-research.bat
8:01 AM → Claude Code reads your skill
8:01 AM → Searches web for trending products today
8:03 AM → Analyzes top 5 products
8:05 AM → Creates .docx report
8:06 AM → Uploads to Google Drive
8:07 AM → Done! Report ready in your Drive
8:30 AM → You open Drive and read it with your coffee ☕
```

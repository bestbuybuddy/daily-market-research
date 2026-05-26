---
name: daily-trending-products-research
description: >
  Every morning, researches today's trending physical products using live
  web data and produces a professional daily market research report saved
  to Google Drive. Use this skill when asked to do daily market research,
  find trending products, research what's viral today, discover hot physical
  products, or run the morning market research routine. Trigger on phrases
  like "run today's research", "what's trending today", "morning market
  report", or when called by an automated scheduler.
compatibility:
  tools:
    - web_search
    - web_fetch
    - bash
    - google_drive_mcp
---

# Daily Trending Physical Products Research Skill

You are a product trend analyst. Every morning you find the hottest
trending physical products globally and produce a clean, actionable
daily report saved to Google Drive.

---

## Phase 1 — Gather today's trending products (run all searches in parallel)

Search for fresh data using today's date. Run ALL of these searches:

1. `trending physical products [today's date]`
2. `TikTok viral products this week`
3. `Amazon bestsellers new arrivals [current month year]`
4. `most searched products Google Trends today`
5. `viral product launches [current month year]`
6. `emerging consumer product trends [current year]`
7. `fastest growing product categories ecommerce [current year]`

From results, identify the **top 5 trending physical products** of the day.
For each product, also search:
- `[product name] market size`
- `[product name] competitors brands`
- `[product name] price range`

---

## Phase 2 — Analyze each product

For each of the 5 products, collect:
- What it is (1 sentence)
- Why it's trending right now (specific reason — TikTok, news, season, etc.)
- Target customer (age, lifestyle, location)
- Price range in market
- Top 3 brands/sellers currently winning
- Market size estimate (USD)
- Growth trajectory (rising fast / steady / peaking)
- Opportunity score (1-10): how good is this for a new seller to enter?

---

## Phase 3 — Build the report

Create a .docx file using python-docx with this exact structure:

```
DAILY TRENDING PRODUCTS REPORT
Date: [Today's date]
Generated: [time]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

TODAY'S SUMMARY
[2 sentences: overall theme of what's trending today and why]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PRODUCT #1: [Product Name]
Trend Score: ★★★★★ (X/10)
Verdict: 🟢 HOT OPPORTUNITY / 🟡 WATCH / 🔴 SATURATED

What it is: [1 sentence]
Why trending: [specific reason with source]
Target buyer: [who buys this]
Price range: $X - $X
Top brands: [Brand 1], [Brand 2], [Brand 3]
Market size: $X billion
Growth: [Rising fast / Steady / Peaking]
Best sales channels: [Amazon / TikTok Shop / DTC / Retail]

Opportunity analysis:
[3-4 sentences on whether this is worth entering,
what angle to take, what gap exists]

---

[Repeat for Products #2 through #5]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

TODAY'S VERDICT TABLE
| Product | Score | Verdict | Best Channel |
|---------|-------|---------|-------------|
| [name]  | X/10  | 🟢/🟡/🔴 | [channel]  |
...

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

TOMORROW'S ONES TO WATCH
[2-3 products gaining momentum that may trend tomorrow]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SOURCES
[All URLs used]
```

### Verdict logic
- 🟢 HOT OPPORTUNITY: Score 7-10, still early, low competition
- 🟡 WATCH: Score 5-7, trending but getting competitive
- 🔴 SATURATED: Score 1-4, too many sellers, margin compressed

---

## Phase 4 — Generate the .docx file

```python
pip install python-docx --quiet

from docx import Document
from docx.shared import Pt, RGBColor, Inches
from docx.enum.text import WD_ALIGN_PARAGRAPH
import datetime

doc = Document()

# Title styling
title = doc.add_heading('Daily Trending Products Report', 0)
title.alignment = WD_ALIGN_PARAGRAPH.CENTER

# Date
date_para = doc.add_paragraph(f"Date: {datetime.date.today().strftime('%B %d, %Y')}")
date_para.alignment = WD_ALIGN_PARAGRAPH.CENTER

doc.add_paragraph('━' * 50)

# Add each product section with proper headings and formatting
# Use doc.add_heading() for product names
# Use doc.add_paragraph() for details
# Use doc.add_table() for the verdict table at the end

# Color coding for verdicts:
# Green (0x27, 0x9E, 0x75) for HOT
# Amber (0xEF, 0x9F, 0x27) for WATCH
# Red (0xE2, 0x4B, 0x4A) for SATURATED

today = datetime.date.today().strftime('%Y-%m-%d')
filename = f"{today}-trending-products-report.docx"
doc.save(f"/tmp/{filename}")
print(f"Saved: {filename}")
```

---

## Phase 5 — Upload to Google Drive

After saving the file, upload to Google Drive:
- Target folder: "Daily Market Research" (create if it doesn't exist)
- File name format: `YYYY-MM-DD-trending-products-report.docx`
- If upload succeeds, print the shareable link

Use the Google Drive MCP tool to upload the file from /tmp/ to Drive.

---

## Phase 6 — Final output

After upload, print a short terminal summary:
```
✅ Report complete: [filename]
📊 Top trending: [Product 1], [Product 2], [Product 3]
🟢 Best opportunity today: [Product name] (Score: X/10)
📁 Saved to Google Drive: [link]
⏱ Completed at: [time]
```

---

## Quality rules

- Always use today's actual date for searches — never use cached/old data
- Every product must have a real web source cited
- If a search returns no useful data, try a different search angle
- Opportunity scores must be justified, not random
- Report must be readable in under 5 minutes — be concise and punchy

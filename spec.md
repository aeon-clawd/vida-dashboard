# Vida Dashboard - Full Spec for Builder

## What to Build
A personal life dashboard - single page web app (index.html + style.css + app.js). NO frameworks, NO npm, pure vanilla HTML/CSS/JS.

## Visual Style
- Dark theme (#0a0a0f background, with subtle gradient)
- Glassmorphism cards (semi-transparent, blur backdrop, subtle borders)
- Color accent: warm amber/gold (#f59e0b) 
- Secondary accent: soft blue (#3b82f6)
- Font: system fonts (Inter if available, else -apple-system, sans-serif)
- Smooth animations on load (cards fade in staggered)
- Responsive: 3-col desktop, 2-col tablet, 1-col mobile

## Modules (each is a glass card)

### 1. Baby Countdown 👶
- THE most prominent card (spans full width on top)
- Shows: "X days until baby arrives" with big animated number
- Below: current pregnancy week (calculate from conception ~Nov 27, 2025, due date Aug 27, 2026)
- Progress bar showing pregnancy progress (0-40 weeks)
- Small text: "Week X of 40 • Y days to go"
- Warm gradient background (amber/pink tones)
- Small fun facts about baby development at current week

### 2. Portfolio Tracker 📈
- Card with investment positions
- Each position shows: name, current allocation, gain/loss % with color (green/red)
- Total portfolio value at top
- Use static data (no API needed for MVP - just hardcode these):
  - S&P 500 USD (ACC): 987.83€ / invested 1000€
  - MSCI China USD (ACC): 935.50€ / invested 1000€  
  - Physical Gold USD (ACC): 632.63€ / invested 500€
  - Brent Crude Oil: 496€ / invested 498€
  - Long JPY Short EUR: 100.38€ / invested 100€
  - Bitcoin: 326.95€ / invested ~300€
  - Cash: 2,546.84€ @ 2% interest
- Pie chart showing allocation (use canvas to draw a simple donut chart)
- Total: ~5,946€ invested + 2,547€ cash ≈ 8,500€

### 3. Weather Widget 🌤️
- Current weather for Valencia, Spain
- Use wttr.in API (free, no key needed): fetch('https://wttr.in/Valencia?format=j1')
- Show: temperature, condition icon (emoji), humidity, wind
- 3-day mini forecast below

### 4. News Headlines 📰
- Sections: Geopolitics, Economy, Science, Tech
- For MVP: Use a placeholder with realistic-looking headlines
- Each headline: title + source + time ago
- Max 3-4 headlines per category
- Small colored dots for category

### 5. Quick Notes 📝
- Simple textarea that saves to localStorage
- Markdown-like formatting on display
- "Today's thoughts" header with current date
- Auto-saves every 2 seconds

### 6. Inspiration / Legacy Quote 💫
- Bottom card, full width
- Rotating quotes about legacy, creation, transcendence
- Include some philosophy quotes (Nietzsche, Seneca, Marcus Aurelius)
- Add some custom ones:
  - "The best time to plant a tree was 20 years ago. The second best time is now."
  - "What will they say about you in 100 years?"
  - "Ideas without execution are just dreams."
- Subtle fade animation between quotes (every 30 seconds)

### 7. Clock & Date
- Top right corner, not a card
- Current time in Spain (CET/CEST) 
- Date formatted nicely in Spanish: "Sábado, 8 de febrero de 2026"

### 8. Greeting
- Top left: "Buenos días/tardes/noches, Joaquín" based on time
- Below: a subtle tagline "Tu vida, de un vistazo"

## Layout (Desktop)
```
[Greeting]                                    [Clock]
[============= Baby Countdown (full width) ==============]
[Portfolio Tracker  ] [Weather  ] [News Headlines        ]
[Quick Notes        ] [Legacy Quote (spans 2 cols)       ]
```

## Layout (Mobile)
Stack all vertically:
1. Greeting + Clock
2. Baby Countdown
3. Portfolio
4. Weather
5. News
6. Notes
7. Quote

## Technical Details
- All in 3 files: index.html, style.css, app.js
- Weather: fetch from wttr.in (CORS-friendly)
- Data persistence: localStorage for notes
- No build step needed
- Should work by opening index.html directly in browser OR served via simple HTTP server

## IMPORTANT
- Make it BEAUTIFUL. This is a gift. Every pixel matters.
- The baby countdown should feel emotional, not clinical
- Smooth animations everywhere
- The dark theme should feel cozy, not cold
- Add subtle particle/star animation in background (optional but nice)

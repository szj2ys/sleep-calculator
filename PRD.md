# PRD: Sleep Calculator

> Status: Ready for Development
> Prototype: `prototype.html` (reviewed & approved by Claude Code)

---

## Problem Statement

Modern adults struggle with sleep — 70M+ Americans have sleep disorders, and millions more search "what time should I go to bed" every month. Existing sleep calculators exist but most are either ugly, ad-cluttered, or lack scientific grounding. Users need a clean, trustworthy tool that tells them the optimal bedtime or wake time based on 90-minute sleep cycle science.

## Solution

A free, mobile-first web calculator that uses 90-minute sleep cycle math to recommend optimal bedtimes or wake times. Dark-themed for nighttime use, backed by educational sleep content, and monetized via non-intrusive ads.

---

## User Stories

1. As a user who wants to wake up at 7:00 AM, I want to see 4 recommended bedtimes based on sleep cycles, so that I can choose one that fits my schedule
2. As a user who is going to bed now at 11:30 PM, I want to see recommended wake-up times, so that I can set my alarm for the best time
3. As a user who takes longer to fall asleep, I want to adjust the fall-asleep time from the default 14 minutes, so that the calculation is personalized
4. As a user in a hurry, I want a "Use Current Time" button, so that I don't have to manually type the time
5. As a mobile user checking before bed, I want a dark-themed, touch-friendly interface, so that it's easy on my eyes and usable one-handed
6. As a user who sees a recommended time, I want to understand what "±10 min window" means, so that I know I don't need to fall asleep at an exact minute
7. As a user who sees the results, I want the optimal cycle (5 cycles / 7.5h) highlighted, so that I can quickly identify the best option
8. As a user curious about sleep science, I want to read about 90-minute cycles, so that I trust the calculator's recommendations
9. As a user who wants a power nap, I want a separate nap calculator, so that I can time a short nap without disrupting nighttime sleep
10. As a parent of a teenager, I want to see age-based sleep recommendations, so that I know how much sleep my child needs
11. As a user browsing sleep tips, I want evidence-based sleep hygiene advice, so that I can improve my sleep quality
12. As a search engine user, I want the site to load fast and be well-structured, so that I find it when searching for sleep calculators
13. As a user on a slow connection, I want the page to load quickly (SSG), so that I'm not waiting for JavaScript to render
14. As a user who finds the tool helpful, I want to share it easily, so that friends can use it too
15. As a user viewing results, I want to see sleep duration (e.g., "7h 30m") alongside the time, so that I understand how much sleep I'll get
16. As a user, I want the time picker to round to 5-minute increments, so that the results are clean and memorable
17. As a user who selects the same time for bed and wake, I want a clear error message, so that I know to fix my input
18. As a user who selects a bedtime that's already passed, I want a "Did you mean tomorrow?" prompt, so that the results make sense
19. As a user viewing results at night, I want subtle animations on the result cards, so that the experience feels polished
20. As a user on mobile, I want a hamburger menu for navigation, so that I can access other pages (nap calculator, tips)

---

## Implementation Decisions

### Architecture

> **Note on rounding + windows:** Times are first calculated precisely, then rounded to 5-minute increments for display. A ±10 minute window is then shown around the rounded time. Example: calculated time 10:47 PM → rounds to 10:45 PM → shows window 10:35–10:55 PM.

- **Framework:** Next.js 15 App Router with TypeScript
- **Styling:** Tailwind CSS v4 with CSS variables for theming
- **Rendering:** Static Site Generation (SSG) for all pages with ISR revalidation (1 hour)
- **State:** Client-side React state only (no database, no API routes)
- **Calculation:** Pure client-side JavaScript math functions

### Modules

#### 1. Sleep Calculator Core (`src/lib/sleep-calculator.ts`)
Deep module — encapsulates all sleep cycle math behind a clean interface.

**Exports:**
- `calculateBedtimes(wakeTime, fallAsleepMinutes): SleepResult[]`
- `calculateWakeTimes(bedtime, fallAsleepMinutes): SleepResult[]`
- `roundToNearest5(date): Date`
- `formatTimeWindow(date): { start, end, display }`

**Types:**
```typescript
interface SleepResult {
  time: Date;
  windowStart: Date;
  windowEnd: Date;
  cycles: number;
  durationMinutes: number;
  label: 'short' | 'moderate' | 'optimal' | 'extended';
  isOptimal: boolean;
}
```

This module has ZERO dependencies and is fully unit-testable.

#### 2. Time Input Component (`src/components/time-input.tsx`)
Reusable time picker with:
- HTML `<input type="time">` with custom styling
- "Use Current Time" button
- 5-minute rounding on change
- Accessible: proper labels, aria attributes

#### 3. Validation & Error Display (`src/components/validation.tsx`)
Handles all user-facing error messages and prompts:
- Same time validation: "Please select different times"
- Past time prompt: "Did you mean tomorrow?" with Yes/No buttons
- Short sleep message: "This is a nap — see our nap calculator"
- Toast-style notifications that auto-dismiss after 5s

#### 3. Mode Toggle Component (`src/components/mode-toggle.tsx`)
Tab toggle between "I want to wake up at" and "I want to fall asleep at".
- Uses `role="tablist"` / `role="tab"` pattern
- `aria-pressed` and `aria-selected` updated dynamically
- Keyboard navigable (arrow keys)

#### 4. Result Cards (`src/components/result-card.tsx`)
Displays one sleep recommendation:
- Cycle count badge
- Time window (±10 min)
- Duration display
- Cycle explanation tooltip
- "Optimal" badge for cycle 5
- Entry animation on appear

#### 5. Content Pages (SSG)
- `/` — Main calculator
- `/nap-calculator` — Power nap calculator (20-min nap focus)
- `/how-much-sleep` — Sleep needs by age (table + explanation)
- `/sleep-tips` — Evidence-based sleep hygiene guide
- `/90-minute-sleep-cycle` — Sleep cycle science article
- `/rem-sleep` — REM vs deep sleep explainer
- `/about` — How the tool works + medical disclaimer

#### 6. Layout & SEO (`src/app/layout.tsx`)
- Shared nav (floating glass pill, hamburger on mobile)
- Shared footer (disclaimer + links)
- Meta description, OG tags, canonical URL
- JSON-LD structured data (WebApplication schema)
- FAQ schema on content pages

### Design System (from prototype)

- **Fonts:** Space Grotesk (headings) + Plus Jakarta Sans (body)
- **Theme:** Dark OLED (#050508) with purple/blue mesh gradients
- **Components:** Double-bezel cards (outer shell + inner core)
- **Animations:** Cubic-bezier transitions (0.32, 0.72, 0, 1), fade-up entry
- **Mobile breakpoint:** 640px, single-column stack

### Edge Case Handling

| Case | Behavior |
|------|----------|
| Midnight crossover | Correctly calculates across midnight (11 PM → 6:30 AM) |
| DST transitions | Use Date objects (browser handles DST), display local time |
| Same bed = wake time | Show error: "Please select different times" |
| Very short sleep (<1 cycle) | Show message: "This is a nap — see our nap calculator" |
| Past time selection | Show "Did you mean tomorrow?" prompt — user confirms, NOT auto-adjusted |
| Minutes = 58-59 | Rounding correctly handles overflow to next hour |

### Ad Integration

- AdSense-ready slots: header (728x90), between results and content (responsive), footer (728x90)
- All ad containers have `min-height` to prevent CLS
- Ads load async after page is interactive
- Reserve space with placeholder divs

---

## Testing Decisions

### What makes a good test
- Tests encode WHY behavior matters, not just WHAT it does
- Test external behavior (inputs → outputs), not implementation details
- Each test should be able to fail independently

### Modules to test

#### Sleep Calculator Core (highest priority — 100% coverage target)
1. `calculateBedtimes` — given wake time 7:00 AM, fall-asleep 14 min, returns 4 results with correct times
2. `calculateBedtimes` — correctly subtracts 14 min fall-asleep time
3. `calculateBedtimes` — cycle 5 is marked as optimal
4. `calculateBedtimes` — times are rounded to 5-minute increments
5. `calculateBedtimes` — handles midnight crossover (wake at 6:30 AM → bedtimes cross midnight)
6. `calculateWakeTimes` — given bed time 11:00 PM, returns correct wake times
7. `calculateWakeTimes` — correctly adds fall-asleep time before counting cycles
8. `roundToNearest5` — rounds 58 minutes to 00 (next hour)
9. `roundToNearest5` — rounds 0 minutes to 0 (no change)
10. `formatTimeWindow` — returns ±10 min window
11. Both modes — durations are calculated correctly
12. Edge case: fall-asleep time of 0 returns valid results
13. Edge case: fall-asleep time of 30 returns valid results

#### Time Input Component
14. Renders with default value
15. "Now" button sets current time (rounded to 5 min)
16. "Now" button handles 58-minute overflow correctly

#### Mode Toggle
17. Default mode is "wake up"
18. Clicking "fall asleep" switches mode and updates label
19. aria-pressed updates correctly on toggle

#### 6. Ad Container (`src/components/ad-slot.tsx`)
Placeholder for AdSense integration:
- Configurable size (header 728x90, responsive in-content, footer 728x90)
- min-height reserved to prevent CLS
- Async loading after page interactive

#### 5. Result Cards
20. Renders time, duration, cycle count
21. Optimal card has "★ Optimal" badge
22. Non-optimal cards do not have the badge

---

## Out of Scope

- Chronotype quiz / personality-based recommendations
- Sleep debt tracker / multi-day tracking
- Jet lag calculator / timezone conversion
- Caffeine cutoff calculator
- User accounts / saved preferences / authentication
- Shareable result URLs (deferred to post-MVP)
- Service worker / PWA support
- Print stylesheet

---

## Further Notes

### SEO Content Strategy
Each content page targets specific high-volume keywords:
- `/` → "sleep calculator", "bedtime calculator"
- `/nap-calculator` → "power nap calculator", "20 minute nap"
- `/how-much-sleep` → "how much sleep do i need", "sleep by age"
- `/sleep-tips` → "how to fall asleep faster", "sleep hygiene"
- `/90-minute-sleep-cycle` → "90 minute sleep cycle", "sleep cycle calculator"
- `/rem-sleep` → "rem sleep", "deep sleep vs rem"

### Performance Budget
- LCP < 2.5s on 3G
- CLS < 0.1 (ad containers reserved)
- FID < 100ms
- All pages pre-rendered via SSG

### Monetization
- Primary: Google AdSense (3 slots per page)
- Future: Affiliate links to sleep products (mattresses, sleep apps)

# Claude Code Build Prompt: Better Together Edina

## REFERENCE FILE

There is a pixel-perfect HTML prototype at `better-together-edina-v5.html` attached to this prompt. This is the **single source of truth** for all design decisions. When in doubt, match the prototype exactly. Open it in a browser to see the target output.

---

## WHAT TO BUILD

A single-page landing page demo of **Better Together Edina** — a community engagement platform for the City of Edina, Minnesota. This is a Ghost Savvy Studios proposal demo responding to an RFP.

**Stack:** Next.js 15 (App Router), TypeScript, Tailwind CSS v4, `next/font/google`, `lucide-react` for icons

---

## STEP 1: PROJECT SETUP

```bash
npx create-next-app@latest better-together-edina --typescript --tailwind --app --eslint --no-src-dir --import-alias "@/*"
cd better-together-edina
npm install lucide-react
```

Configure `next.config.ts` to allow Unsplash images:
```ts
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' }
    ]
  }
};
```

---

## STEP 2: DESIGN TOKENS — globals.css

Use Tailwind v4's CSS-first config via `@theme` in `app/globals.css`. Define ALL custom colors, fonts, and variables here — NOT in `tailwind.config.ts`.

### Color Palette (exact hex values — do not approximate)

| Token | Hex | Usage |
|---|---|---|
| `--color-green` | `#00694E` | Primary — buttons, links, active states, badges |
| `--color-green-hover` | `#005840` | Primary hover |
| `--color-green-deep` | `#00321E` | Hero bg overlay, CTA bg, footer image band dark |
| `--color-green-tint` | `#e8f4ee` | Active nav bg, tag bg, value icon bg, selection bg |
| `--color-ink` | `#0e1311` | Darkest text — h1, h2, card titles, nav brand |
| `--color-text` | `#293330` | Body text default |
| `--color-muted` | `#5c6963` | Card excerpts, secondary text, drawer link text |
| `--color-dim` | `#8a9690` | Meta text, filter labels, phase numbers, card meta |
| `--color-silver` | `#b3bdb7` | Hover borders, search placeholder, icon strokes |
| `--color-rule` | `#dee2df` | Borders, dividers, chip borders |
| `--color-tint` | `#f1f3f2` | Card footer border, subtle bg, drawer borders |
| `--color-bg` | `#f7f8f7` | Page background |
| `--color-white` | `#ffffff` | Cards, nav, inputs |
| `--color-amber` | `#9a7200` | "In Progress" badge, amber map pins |
| `--color-blue` | `#17527a` | "Informational" badge, blue map pins |
| `--color-coral` | `#843628` | "Public Hearing" badge |

### Typography

Load via `next/font/google` in `layout.tsx`:
- **Fraunces** — variable, weights 300–700, italic. Used for: hero h1, section h2, card titles, stat numbers, footer brand, update day numbers.
- **DM Sans** — variable, weights 300–700. Used for: everything else (body, nav, labels, buttons, meta, inputs).

### Type Scale (reference — use Tailwind classes where possible, custom where needed)

| Element | Font | Size | Weight | Letter-spacing | Notes |
|---|---|---|---|---|---|
| Hero h1 | Fraunces | clamp(30px, 5.2vw, 56px) | 300 | -0.035em | `em` tag: weight 400, italic, color `#7ee0be` |
| Hero overline | DM Sans | 10px | 700 | 0.18em | uppercase, `rgba(255,255,255,.28)` |
| Hero subtext | DM Sans | 15px | 300 | 0.01em | `rgba(255,255,255,.42)` |
| Section h2 | Fraunces | 19px | 500 | -0.015em | color: ink |
| Section subtitle | DM Sans | 12.5px | 400 | — | color: dim |
| Card title (featured) | Fraunces | 16px (first card: 18px) | 500 | -0.01em | |
| Card title (grid) | Fraunces | 15px | 500 | -0.01em | |
| Card category | DM Sans | 9.5px | 700 | 0.08em | uppercase, color: green |
| Card excerpt | DM Sans | 12.5px | 400 | — | color: muted, 2-line clamp |
| Card meta | DM Sans | 11px | 500 | — | color: dim |
| Phase number | DM Sans | 9.5px | 600 | — | color: dim |
| Nav links | DM Sans | 13px | 500 | — | color: muted |
| Nav brand | Fraunces | 14.5px | 500 | -0.02em | color: green |
| Button text | DM Sans | 12.5px | 600 | — | |
| Chip text | DM Sans | 12px | 500 | — | |
| Filter label | DM Sans | 10px | 700 | 0.08em | uppercase, color: dim |
| Badge text | DM Sans | 9px | 700 | 0.05em | uppercase, white |
| Department tag | DM Sans | 8.5px | 700 | 0.04em | uppercase |
| Stat number (hero) | Fraunces | 22px | 400 | -0.02em | white |
| Stat label (hero) | DM Sans | 9.5px | 600 | 0.07em | uppercase |
| Update title | DM Sans | 13.5px | 600 | — | |
| Update body | DM Sans | 12px | 400 | — | |
| Footer link | DM Sans | 12.5px | 400 | — | |
| Footer heading | DM Sans | 9px | 700 | 0.12em | uppercase |

### Spacing & Radius

- Page max-width: `1240px`
- Container padding: `24px` mobile, `40px` at 768px+
- Border radius: `8px` (buttons, inputs, search bar, map overlays), `12px` (cards, CTA, map container, update cards)
- Badge radius: `3px`
- Section vertical padding: `44px`
- Card gap: `12px`
- Card body padding: `16px` (featured first: `18px`)

### Transitions

- Default: `0.18s cubic-bezier(.4,0,.2,1)` — for borders, colors, backgrounds
- Image zoom: `0.7s cubic-bezier(.16,1,.3,1)` — card images on hover
- Reveal animation: `0.4s cubic-bezier(.16,1,.3,1)` (ease-out)
- Mobile drawer: `0.3s cubic-bezier(.32,.72,0,1)` — iOS spring feel

### Selection Style
```css
::selection { background: #e8f4ee; color: #00694E; }
```

### Focus Visible
```css
:focus-visible { outline: 2px solid #00694E; outline-offset: 2px; border-radius: 4px; }
```

---

## STEP 3: FILE STRUCTURE

```
app/
  layout.tsx              — Root layout: fonts, metadata, body classes
  page.tsx                — Home page: composes all sections in order
  globals.css             — Tailwind v4 @theme tokens + global styles

components/
  AlertBar.tsx            — Dismissible alert banner
  Navigation.tsx          — Sticky nav with frosted glass + mobile burger
  MobileDrawer.tsx        — Slide-out right drawer for mobile
  Hero.tsx                — Full-bleed hero with image, search, stats
  AnimatedCounter.tsx     — Client component: counts up numbers on scroll
  FilterBar.tsx           — Category chips + view toggle
  SectionHeader.tsx       — Reusable h2 + subtitle + link row
  ProjectCard.tsx         — Card with image, badge, meta, phase bar
  FeaturedProjects.tsx    — 3-col featured grid
  InteractiveMap.tsx      — SVG map with pins and tooltips
  AllProjects.tsx         — 3-col grid with load more
  UpdateCard.tsx          — Date + title + excerpt + tag
  LatestUpdates.tsx       — 2-col update grid
  CTABanner.tsx           — Dark green email signup banner
  ValuesBar.tsx           — 5 icon+label items
  Footer.tsx              — 4-tier footer (images, newsletter, grid, bar)
  AccessibilityWidget.tsx — Fixed FAB bottom-right

lib/
  data.ts                 — All typed data arrays
  types.ts                — TypeScript interfaces
```

---

## STEP 4: DATA — `lib/types.ts` and `lib/data.ts`

### Types

```typescript
export type ProjectStatus = 'open' | 'progress' | 'info' | 'hearing';

export interface Project {
  id: string;
  title: string;
  status: ProjectStatus;
  department?: string;
  category: string;
  excerpt: string;
  comments: number;
  views?: string;
  surveyLabel?: string;
  phase: number;        // 1-4
  totalPhases: number;  // always 4
  image: string;        // Unsplash URL
}

export interface Update {
  id: string;
  month: string;
  day: number;
  title: string;
  excerpt: string;
  tag: string;
}

export interface Value {
  icon: string;    // lucide icon name
  title: string;
  description: string;
}

export interface MapPin {
  id: string;
  label: string;
  letter: string;
  color: 'green' | 'amber' | 'blue';
  top: string;   // CSS percentage
  left: string;  // CSS percentage
}
```

### Project Data

```typescript
export const featuredProjects: Project[] = [
  {
    id: 'vernon-ave',
    title: 'Vernon Avenue & Highway 100 Interchange Improvements',
    status: 'progress',
    department: 'Public Works',
    category: 'Infrastructure',
    excerpt: 'Major bridge replacement over Hwy 100 and the CP Railroad in partnership with Hennepin County and MnDOT.',
    comments: 142,
    views: '1.2k',
    phase: 3, totalPhases: 4,
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80'
  },
  {
    id: 'budget-2026',
    title: '2026 Budget & Tax Levy',
    status: 'open',
    department: 'Finance',
    category: 'Budget & Finance',
    excerpt: 'The City is considering a $228M budget for 2026, including the proposed $65.5M tax levy.',
    comments: 87,
    views: '3.4k',
    phase: 2, totalPhases: 4,
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80'
  },
  {
    id: 'semap',
    title: 'Safe & Equitable Mobility Action Plan',
    status: 'open',
    department: 'Engineering',
    category: 'Transportation',
    excerpt: 'Comprehensive plan to reduce fatal and serious injury crashes for all road users.',
    comments: 63,
    surveyLabel: 'Survey',
    phase: 2, totalPhases: 4,
    image: 'https://images.unsplash.com/photo-1519003300449-424ad0405076?w=800&q=80'
  }
];

export const allProjects: Project[] = [
  {
    id: 'prospect-knolls',
    title: 'Prospect Knolls Roadway Reconstruction',
    status: 'progress',
    category: 'Infrastructure',
    excerpt: '2026 roadway reconstruction including pavement, utility, and pedestrian improvements.',
    comments: 34, phase: 1, totalPhases: 4,
    image: 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=600&q=75'
  },
  {
    id: 'parklawn',
    title: 'Parklawn Court Roadway Reconstruction',
    status: 'progress',
    category: 'Infrastructure',
    excerpt: 'Complete reconstruction of roadway pavement and utility improvements.',
    comments: 18, phase: 1, totalPhases: 4,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=75'
  },
  {
    id: 'art-center',
    title: 'Edina Art Center — Southdale Location',
    status: 'info',
    category: 'Community',
    excerpt: 'Moving into the new Southdale Library building. Learn about the transition.',
    comments: 56, phase: 2, totalPhases: 4,
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&q=75'
  },
  {
    id: 'water-treatment',
    title: 'Water Treatment Expansion',
    status: 'open',
    category: 'Utilities',
    excerpt: "Expanding capacity to serve Edina's growing infrastructure needs.",
    comments: 22, phase: 1, totalPhases: 4,
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=75'
  },
  {
    id: 'railroad',
    title: 'Railroad Crossing Safety & Quiet Zones',
    status: 'info',
    category: 'Transportation',
    excerpt: 'Evaluating improvements and quiet zone designations at crossings.',
    comments: 41, phase: 3, totalPhases: 4,
    image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=600&q=75'
  },
  {
    id: 'rivian',
    title: 'Rivian at Galleria — Conditional Use Permit',
    status: 'hearing',
    category: 'Planning & Zoning',
    excerpt: 'CUP application review for Rivian showroom at the Galleria.',
    comments: 28, phase: 2, totalPhases: 4,
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=75'
  }
];

export const updates: Update[] = [
  { id: 'u1', month: 'Jan', day: 13, title: 'Vernon Ave: Noise Wall Planking Delivery', excerpt: 'Installation begins Jan 21 on northbound Hwy 100 onramp. Temporary closures 9am–4pm.', tag: 'Infrastructure' },
  { id: 'u2', month: 'Jan', day: 10, title: 'Council Approves Public Safety Resolution', excerpt: 'Affirming commitment to constitutional rights and equal treatment for all residents.', tag: 'City Council' },
  { id: 'u3', month: 'Jan', day: 8, title: 'Community Food Drive for VEAP', excerpt: 'Supporting families experiencing food insecurity through Volunteers Enlisted to Assist People.', tag: 'Community' },
  { id: 'u4', month: 'Jan', day: 6, title: 'Water Meter Replacement Program', excerpt: 'Meters replaced over four years for accurate billing and resource efficiency.', tag: 'Utilities' }
];

export const mapPins: MapPin[] = [
  { id: 'p1', label: 'Vernon Ave & Hwy 100', letter: 'V', color: 'amber', top: '20%', left: '43%' },
  { id: 'p2', label: 'Presidents A & B', letter: 'P', color: 'green', top: '49%', left: '19%' },
  { id: 'p3', label: 'Prospect Knolls', letter: 'K', color: 'green', top: '32%', left: '32%' },
  { id: 'p4', label: 'Southdale Planning', letter: 'S', color: 'blue', top: '72%', left: '63%' },
  { id: 'p5', label: 'Art Center', letter: 'A', color: 'green', top: '41%', left: '72%' },
  { id: 'p6', label: 'Rosland Park', letter: 'R', color: 'blue', top: '59%', left: '27%' },
  { id: 'p7', label: 'Water Treatment', letter: 'W', color: 'green', top: '80%', left: '52%' }
];

export const footerImages: string[] = [
  'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400&q=70',
  'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400&q=70',
  'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=400&q=70',
  'https://images.unsplash.com/photo-1494526585095-c41746248156?w=400&q=70',
  'https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=400&q=70',
  'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&q=70'
];

export const heroStats = [
  { value: 247, label: 'Active Projects' },
  { value: 12840, label: 'Members' },
  { value: 3206, label: 'Comments' },
  { value: 18, label: 'Open Feedback' }
];

export const searchSuggestions = ['Parks', 'Street Reconstruction', 'Vernon Ave', 'Budget', 'Zoning'];

export const filterChips = ['All', 'Open for Feedback', 'Infrastructure', 'Parks & Rec', 'Hearings', 'Zoning', 'Budget'];

export const navLinks = [
  { label: 'Projects', href: '#', active: true },
  { label: 'Map', href: '#' },
  { label: 'Updates', href: '#' },
  { label: 'Hearings', href: '#' },
  { label: 'About', href: '#' }
];
```

---

## STEP 5: COMPONENT SPECIFICATIONS

### AlertBar.tsx
- Client component (`'use client'`)
- State: `dismissed` boolean, removes from DOM on dismiss
- Full-width, `bg-ink`, text `rgba(255,255,255,.7)`, font-size 12.5px, centered flex, 9px padding vertical
- Amber dot (4×4px circle, `#d4a017`) before text
- Link: white, semibold, 1px bottom border `rgba(255,255,255,.2)`, hover: full white border
- Close button: absolute right 14px, color `rgba(255,255,255,.2)`, hover `.5`
- Content: "Vernon Ave & Hwy 100 — noise wall work begins Jan 21" + link "View updates"

### Navigation.tsx
- **Frosted glass sticky nav**: `position: sticky; top: 0; z-index: 100; background: rgba(255,255,255,.92); backdrop-filter: blur(12px);` with `border-bottom: 1px solid var(--rule)`
- Height: `52px`, content max-width 1240px
- **Brand (left):** 28px green circle with white "E" in Fraunces 11px semibold + "Better Together Edina" in Fraunces 14.5px medium green
- **Center links:** Projects (active: green text + green-tint bg), Map, Updates, Hearings, About — 13px medium, 5px 12px padding, 5px radius
- **Right:** Language toggle "EN / ES" (11.5px, bordered, 4px radius) + "Sign In" (13px semibold green link) + "Create Account" button (12.5px semibold, green bg white text, 5px radius, 6px 15px padding)
- **Mobile (≤860px):** Hide center links, language, sign in, create account. Show hamburger button (20×20 SVG: 3 horizontal lines, stroke-width 2)

### MobileDrawer.tsx
- Client component (`'use client'`)
- Two elements: overlay (fixed inset, z-199, `rgba(0,0,0,.3)`) + drawer panel
- Drawer: fixed right, top to bottom, z-200, width `min(320px, 85vw)`, white bg
- **Slide animation:** `transform: translateX(100%)` closed → `translateX(0)` open, transition `0.3s cubic-bezier(.32,.72,0,1)`
- **Overlay:** opacity 0→1 on open, `transition: opacity .25s ease`
- Lock `document.body.style.overflow = 'hidden'` when open
- **Header:** brand (same as nav) + close button (X icon, 20px)
- **Links:** Each is 48px tall (Apple HIG touch target), 16px medium text, full-width, left padding 24px, hover bg tint
- **Actions at bottom:** Create Account (full width, 14px, 8px radius, 12px padding) + Sign In (centered, 14px)

### Hero.tsx
- Full-bleed background image: `https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1600&q=80`
- Image: `object-fit: cover; object-position: center 40%`
- Dark green overlay: `linear-gradient(180deg, rgba(0,50,30,.94) 0%, rgba(0,50,30,.86) 50%, rgba(0,50,30,.97) 100%)`
- Padding-top: 68px (52px on mobile)
- **Overline:** "CITY OF EDINA, MINNESOTA" — 10px, 700 weight, 0.18em tracking, uppercase, `rgba(255,255,255,.28)`. Has `::before` and `::after` pseudo-elements: 20px wide, 1px tall, `rgba(255,255,255,.12)` — flanking horizontal rules (implement as inline elements)
- **H1:** "Your voice shapes / Edina's future" — Fraunces, clamp(30px,5.2vw,56px), weight 300, -0.035em tracking, max-width 640px. The `<em>` tag on "Edina's future": weight 400, italic, color `#7ee0be`
- **Subtitle:** 15px, weight 300, `rgba(255,255,255,.42)`, max-width 440px, letter-spacing 0.01em
- **Search bar:** White bg, 8px radius, max-width 560px. Contains: Search icon (16px, stroke silver) + input (14px, placeholder silver weight 300) + green button "Search" (12.5px semibold, 6px radius, 8px 18px padding, 3px margin). **Mobile (≤600px):** button text hidden, shows `→` instead
- **Search suggestions:** Row of bordered tags below search — 11px, `rgba(255,255,255,.22)`, border `rgba(255,255,255,.06)`, 3px radius, 2px 8px padding. Hover: brighter border and text
- **Stats bar:** 4-column grid at bottom, separated by top border `rgba(255,255,255,.05)`. Each stat: Fraunces 22px weight 400 white number + 9.5px uppercase label. Right borders `rgba(255,255,255,.03)` between items. **Mobile (≤600px):** 2×2 grid, second item loses right border

### AnimatedCounter.tsx
- Client component with `useEffect` + `useRef` + IntersectionObserver
- On intersection (threshold 0.3), animate from 0 to target value over 1200ms
- Easing: cubic ease-out `1 - Math.pow(1 - progress, 3)`
- Format numbers ≥ 1000 with `toLocaleString()` (adds commas)
- Only animate once (disconnect observer after trigger)

### FilterBar.tsx
- Client component (interactive chips)
- White bg, bottom border rule, 10px vertical padding
- **Left:** "FILTER" label (10px, 700, uppercase, 0.08em tracking, dim) + scrollable chip row
- Chips: 5px 13px padding, 5px radius, 12px medium, rule border. Active: green bg, green border, white text. Horizontal scroll with hidden scrollbar on mobile.
- **Right (hidden ≤600px):** Segmented control — 3 buttons ("Grid", "List", "Map"), 5px 11px padding, 11px medium, rule borders. Active: tint bg, ink text

### ProjectCard.tsx
- Reusable. Props: `project: Project`, `variant: 'featured' | 'grid'`, `isFirstFeatured?: boolean`
- **Image area:** `overflow-hidden`, heights: featured 210px (first: 270px), grid 130px
- Image: `object-fit: cover`, hover scale 1.03 over 0.7s with `cubic-bezier(.16,1,.3,1)`
- Gradient overlay: bottom 30% to 0%, `rgba(0,0,0,.3)` to transparent
- **Badge (top-left, 10px offset):** 3px 8px padding, 3px radius, 9px weight 700, uppercase. Colors: open→green, progress→amber, info→blue, hearing→coral. Labels: "Open for Input", "In Progress", "Info", "Hearing"
- **Department tag (top-right, 10px offset):** Only on featured cards with department. 2px 6px padding, 3px radius, 8.5px 700, `rgba(255,255,255,.88)` bg, muted text, uppercase
- **Body:** category label (green, 9.5px 700, uppercase, 0.08em) → title (Fraunces, sizes per variant) → excerpt (12.5px, muted, 2-line clamp) → footer (top border tint)
- **Footer:** Left: comment icon (11px, `MessageSquare` from lucide) + count, plus views/survey if present. Right: phase bar — 4 segments (10×2.5px, 1.5px radius), filled = green, empty = rule + "X/4" label

### InteractiveMap.tsx
- 12px radius, 1px rule border, height 340px (260px ≤600px)
- **Background:** CSS gradient `linear-gradient(155deg, #cdd6cf 0%, #b9c4bc 50%, #aeb9b2 100%)`
- **SVG overlay (full size):** Road lines (4-5px wide, `rgba(255,255,255,.1)`) for HWY 100 (vertical ~43%), HWY 62 (horizontal ~43%), I-494 (horizontal ~82%). Neighborhood labels in `rgba(255,255,255,.06)` at 10px: MORNINGSIDE (top-left), HIGHLANDS (top-right), COUNTRYSIDE (bottom-left), SOUTHDALE (bottom-right)
- **Map pins:** 24px circles, 2px white border, positioned absolute with percentage top/left. Letter inside (9px 700 white). Colors: green/amber/blue per data
- **Tooltips:** Appear above pin on hover. `background: ink`, white text, 10px semibold, 3px 8px padding, 3px radius. Has CSS triangle arrow pointing down. Opacity 0→1, slides up 4px on hover
- **Overlays:** Info card top-left ("Edina, MN" Fraunces 12.5px + "7 active projects" 10.5px). Search input top-right (hidden ≤600px). Legend bottom-right (3 colored dots + labels)

### Footer.tsx — Four tiers:

**Tier 1 — Image Band:**
- 6-column grid, 120px height (3 cols / 90px at ≤900px, 2 cols / 70px at ≤500px)
- Unsplash images with `filter: brightness(.35) saturate(.45)`, hover: `.55` and `.65`
- Hide extra images via CSS `:nth-child(n+4)` and `:nth-child(n+3)` at breakpoints

**Tier 2 — Newsletter Strip:**
- Bottom border `rgba(255,255,255,.04)`, 36px padding vertical
- Left: Fraunces h3 "Never miss an update" (18px, weight 400, white) + p (12.5px, `rgba(255,255,255,.3)`)
- Right: Email input (12.5px, 9px 14px padding, border `.06` opacity, bg `.03`) + "Subscribe" button (green bg, 12.5px semibold)
- Stacks on ≤700px

**Tier 3 — Main Grid:**
- 5-column grid `1.5fr 1fr 1fr 1fr 1.2fr`, 44px padding, 28px gap (3-col at ≤1000px, 2-col at ≤600px)
- **Col 1:** Brand name (Fraunces 16px medium white) + description (12.5px, 38% white) + social icons (4 × 30px bordered squares — Facebook, X, Instagram, YouTube)
- **Col 2 — Explore:** All Projects, Project Map, Public Hearings, Surveys, Updates
- **Col 3 — Resources:** How It Works, FAQs, Accessibility, Privacy, Terms
- **Col 4 — Departments:** Public Works, Community Dev, Parks & Rec, Finance, Engineering
- **Col 5 — City of Edina:** Address (4801 W. 50th Street / Edina, MN 55424), phone (952-927-8861, 13px semibold 60% white), email (mail@EdinaMN.gov, green with underline), hours (Mon–Fri 8 AM – 4:30 PM, separated by top border)
- Column headers: 9px 700, 0.12em tracking, uppercase, 15% white opacity

**Tier 4 — Bottom Bar:**
- 18px padding, flex row (column on ≤600px centered)
- Left: "© 2026 City of Edina, Minnesota" (11px, 18% white)
- Center: links (Accessibility, Privacy, Terms, EdinaMN.gov) — 11px, 18% white
- Right: "WCAG 2.2 AA" badge (9.5px, 12% white, 1px border 4% white, 3px 9px padding)

### AccessibilityWidget.tsx
- Fixed bottom-right, 16px offset, z-50
- 38px green circle, `box-shadow: 0 2px 8px rgba(0,0,0,.15)`, white accessibility icon (person SVG, 16px)
- Hover: `#005840` bg

---

## STEP 6: PAGE COMPOSITION — `app/page.tsx`

```tsx
// Compose all sections in exact order:
<AlertBar />
<Navigation />
<MobileDrawer />         // renders overlay + drawer panel
<Hero />
<FilterBar />
<section>                // Featured Projects
  <SectionHeader title="Featured Projects" subtitle="Actively seeking community input" link="View all" />
  <FeaturedProjects />
</section>
<section>                // Map (no top padding)
  <SectionHeader title="Explore by Location" subtitle="Find projects near you" />
  <InteractiveMap />
</section>
<section>                // All Projects
  <SectionHeader title="All Projects" subtitle="247 projects across Edina" link="Sort & Filter" />
  <AllProjects />
</section>
<section>                // Updates
  <SectionHeader title="Latest Updates" subtitle="Recent project news" link="All updates" />
  <LatestUpdates />
</section>
<CTABanner />
<ValuesBar />
<Footer />
<AccessibilityWidget />
```

---

## STEP 7: SCROLL REVEAL ANIMATION

Use an IntersectionObserver-based hook or component. Each section wrapper should start at `opacity: 0; transform: translateY(14px)` and animate to `opacity: 1; transform: none` over `0.4s` with the ease-out curve when it enters the viewport at threshold `0.04`. Only trigger once per element.

---

## STEP 8: RESPONSIVE BREAKPOINTS

| Breakpoint | Changes |
|---|---|
| ≤1000px | Featured + All Projects grids → 2 columns. Footer main grid → 3 columns |
| ≤900px | Footer image band → 3 columns, 90px. Hide images 4-6 |
| ≤860px | Nav: hide center links, language, sign in, CTA. Show burger |
| ≤700px | Updates grid → 1 column. CTA banner → stacked column. Footer newsletter → stacked. Values → wrap |
| ≤600px | All grids → 1 column. Hero stats → 2×2. Search button → arrow only. View toggle hidden. Map → 260px, hide search overlay. Footer images → 2 cols, 70px. Footer grid → 2 columns. Footer bar → centered column |
| ≤500px | Footer image band → 2 columns |

---

## CRITICAL IMPLEMENTATION NOTES

1. **No emojis anywhere.** All icons must be Lucide React or inline SVGs.
2. **No glassmorphism on cards.** The ONLY backdrop-blur is on the nav bar.
3. **No box-shadows on cards.** Cards have 1px borders only. Hover = border-color shift from rule → silver. No translateY lifts.
4. **Image hover = scale 1.03** on the `<img>` element inside the card (not the card itself). 0.7s duration.
5. **Use `next/image`** with `fill` prop for card images inside relative-positioned containers. Set `sizes` prop appropriately. Use `unoptimized` if you encounter issues with Unsplash.
6. **Fonts:** Load Fraunces (weights 300-700 + italic) and DM Sans (weights 300-700) via `next/font/google`. Apply them as CSS variables so Tailwind can reference them.
7. **Client components** should be minimal: AlertBar (dismiss state), MobileDrawer (open/close + body scroll lock), FilterBar (active chip/view state), AnimatedCounter (IntersectionObserver), InteractiveMap (pin hover states are CSS-only — no client JS needed).
8. **Tailwind v4:** Use `@theme` directive in globals.css rather than `tailwind.config.ts`. If a value can't be expressed in Tailwind classes, use inline styles or a small custom CSS class.
9. **The page is a single-page demo.** All `href="#"` links are non-functional. No routing needed.
10. **Accessibility:** All interactive elements need proper aria-labels. All images need alt text. Focus-visible styles are defined globally. Color contrast has been verified for WCAG 2.1 AA.
11. **No third-party UI libraries.** No shadcn, no Radix, no Headless UI. Everything is custom-built to match the prototype exactly.
12. **Performance:** Use `loading="lazy"` on images below the fold (all project cards, footer images). Hero image should be eager/priority.

---

## VERIFICATION

After building, check:
- [ ] Frosted glass nav works on scroll (text behind is blurred)
- [ ] Hero stat counters animate from 0 on first scroll into view
- [ ] Cards have subtle image zoom on hover (not card lift)
- [ ] Mobile drawer slides from right with spring animation
- [ ] Filter chips toggle active state
- [ ] All grids collapse properly at each breakpoint
- [ ] Footer image band reduces columns at breakpoints
- [ ] Page background is `#f7f8f7`, not white
- [ ] No emojis, no box-shadows on cards, no glassmorphism except nav
- [ ] Text selection is green tint + green text
- [ ] Focus-visible outlines appear with keyboard navigation

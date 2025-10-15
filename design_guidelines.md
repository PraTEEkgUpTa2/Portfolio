# Portfolio Website Design Guidelines for Prateek Gupta

## Design Approach: Minimal Aesthetic with Warm Sophistication

**Selected Approach**: Hybrid - Drawing inspiration from modern portfolio leaders (Awwwards, Bruno Simon's portfolio) combined with Material Design's interaction principles for a unique, warm minimal aesthetic.

**Core Design Philosophy**: Create a serene, sophisticated developer portfolio that feels organic and refined, using soft earth tones and generous whitespace to let work speak for itself while providing subtle interactive delight.

---

## Color Palette

### Primary Colors (Dark Mode)
- **Background Base**: 25 8% 12% (Deep charcoal with warm undertone)
- **Background Elevated**: 28 10% 18% (Slightly lifted surface)
- **Coffee Brown Primary**: 30 35% 65% (Light coffee brown - hero accent)
- **Coffee Brown Muted**: 28 25% 45% (Deeper coffee for borders/dividers)

### Primary Colors (Light Mode)
- **Background Base**: 35 30% 96% (Warm cream white)
- **Background Card**: 32 25% 92% (Soft beige cards)
- **Coffee Brown Primary**: 25 40% 50% (Rich coffee brown)
- **Coffee Brown Secondary**: 28 30% 70% (Lighter coffee accent)

### Text Colors
- **Heading**: 28 15% 20% (dark) / 35 20% 95% (light)
- **Body**: 25 10% 40% (dark) / 30 8% 30% (light)
- **Muted**: 24 8% 55% (dark) / 28 6% 50% (light)

---

## Typography

**Primary Font**: 'Inter' (Google Fonts) - Clean, modern, professional
**Accent Font**: 'Space Grotesk' (Google Fonts) - For headings and section titles

### Type Scale
- **Hero Name**: text-6xl md:text-7xl lg:text-8xl, font-bold, tracking-tight
- **Section Headings**: text-4xl md:text-5xl, font-semibold, Space Grotesk
- **Subsection**: text-2xl md:text-3xl, font-medium
- **Body Large**: text-lg, leading-relaxed
- **Body**: text-base, leading-relaxed
- **Small/Captions**: text-sm, tracking-wide, uppercase

---

## Layout System

**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24, 32 for consistent rhythm
- **Section Padding**: py-20 md:py-32 (generous vertical space)
- **Container Max-Width**: max-w-7xl for content sections
- **Card Spacing**: gap-6 md:gap-8 in grids
- **Element Spacing**: space-y-6 for vertical stacking

**Grid System**: 
- Projects/Skills: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Experience: Single column with timeline visual
- Content Cards: max-w-4xl centered for readability

---

## Component Library

### Hero Section
- Full-height welcome (min-h-screen) with centered content
- Animated name reveal with staggered character fade-in
- Subtle animated coffee-colored gradient blob background (organic shapes)
- Role subtitle with typing effect or fade-in
- Smooth scroll indicator at bottom

### Navigation
- Minimal top-bar with logo/name on left
- Section links on right (About, Projects, Experience, Contact)
- Subtle backdrop blur on scroll (backdrop-blur-md)
- Coffee brown active indicator underline

### Project Cards
- Elevated cards with soft shadow (shadow-lg with coffee tint)
- Hover state: Gentle lift (translate-y-[-4px]) + increased shadow
- Project thumbnail placeholder with coffee overlay
- Tech stack tags: Pill-shaped, coffee brown outline, small text
- "View Project" link with arrow icon on hover

### Tech Stack Grid
- Icon + label combination in bordered sections
- 4-column grid on desktop, 2 on tablet, 1 on mobile
- Hover: Coffee brown border highlight + subtle scale
- Category grouping (Frontend, Backend, Tools)

### Timeline (Experience)
- Vertical line connector in coffee brown
- Circle nodes for each position
- Card expansion on hover revealing full details
- Date badges positioned on timeline

### Contact Section
- Centered layout with social icon buttons
- Coffee brown icon fills on hover
- Email with copy-to-clipboard toast notification
- Subtle background pattern (dots/grain texture)

### Footer
- Minimal single line with copyright
- Social icons repeated in coffee brown

---

## Images

### Hero Section Image
**Not Required** - Use animated gradient blob background instead for minimal aesthetic

### Project Thumbnails (3 Required)
1. **Quick Deck**: Dashboard mockup showing AI slide generation interface with preview panels
2. **Solfinity**: Wallet interface displaying Solana balance and transaction options
3. **Motion-Note**: Note-taking app screenshot with hierarchical document tree

**Placement**: Featured prominently in project cards grid
**Style**: Soft rounded corners (rounded-xl), coffee brown subtle overlay on hover

---

## Animations & Interactions

**Principle**: Minimal, purposeful micro-interactions only

- **Scroll Reveal**: Fade-up animation for sections (opacity 0→1, translate-y 20px→0)
- **Hero Name**: Character-by-character reveal with stagger delay
- **Card Hovers**: Gentle lift (4px) with smooth transition (300ms ease)
- **Link Underlines**: Animated from left-to-right on hover
- **Button States**: Slight scale (0.98) on active press
- **No**: Page transitions, parallax effects, or distracting animations

---

## Unique Features

1. **Coffee Stain Accent**: Subtle organic coffee ring watermark behind hero name (ultra-low opacity)
2. **Grain Texture Overlay**: Fine noise texture (2% opacity) across entire site for warmth
3. **Dynamic Gradient Blobs**: Slow-moving abstract shapes in background using coffee tones
4. **Scroll Progress Bar**: Thin coffee brown bar at top showing read progress
5. **Code Snippet Showcase**: Minimal code editor mockup showing a TypeScript snippet in "About" section

---

## Accessibility & Quality Standards

- **Contrast Ratios**: All text meets WCAG AA (4.5:1 minimum)
- **Dark Mode**: Full implementation with smooth toggle transition
- **Focus States**: Coffee brown outline (outline-offset-2) on all interactive elements
- **Responsive Images**: Lazy loading with blur-up placeholders
- **Smooth Scrolling**: CSS scroll-behavior: smooth with offset for fixed nav
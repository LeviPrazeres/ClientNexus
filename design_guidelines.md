# Design Guidelines: Gerenciador de Clientes

## Design Approach
**Selected Approach**: Modern Material Design with Custom Branding  
**Justification**: A client management system requires clarity, efficiency, and data organization. Material Design provides excellent patterns for forms, tables, and data interactions while allowing customization for your brand identity.

**Core Principles**:
- Information hierarchy through typography and spacing
- Seamless interactions with micro-feedback
- Data-first design with visual breathing room
- Professional aesthetic that builds trust

---

## Color Palette

### Light Mode (Primary)
- **Background**: 0 0% 98% (soft white)
- **Surface**: 0 0% 100% (pure white cards)
- **Primary**: 213 94% 68% (soft blue for main actions)
- **Edit Action**: 45 93% 58% (warm yellow - user specified)
- **Delete Action**: 0 84% 60% (vibrant red - user specified)
- **Success**: 142 71% 45% (green for confirmations)
- **Text Primary**: 220 9% 20% (dark charcoal)
- **Text Secondary**: 220 9% 46% (muted gray)
- **Border**: 220 13% 91% (subtle dividers)

### Gradient Accents
- **Header Gradient**: Linear from 213 94% 68% to 266 85% 72% (blue to purple)
- **Card Hover**: Subtle gradient overlay 0 0% 100% to 213 94% 98%

---

## Typography

**Font Stack**: 
- Primary: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif
- Load via Google Fonts CDN

**Hierarchy**:
- **Page Title (H1)**: 32px / 2rem, weight 700, letter-spacing -0.02em
- **Section Headers (H2)**: 24px / 1.5rem, weight 600
- **Card Titles (H3)**: 18px / 1.125rem, weight 600
- **Body Text**: 16px / 1rem, weight 400, line-height 1.6
- **Small Text**: 14px / 0.875rem, weight 400
- **Labels**: 14px / 0.875rem, weight 500, uppercase, letter-spacing 0.05em

---

## Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16 (p-2, m-4, gap-6, etc.)

**Grid Structure**:
- Container: max-w-7xl mx-auto px-4 md:px-8
- Two-column layout on desktop: Sidebar (280px) + Main Content (flex-1)
- Single column stack on mobile (< 768px)
- Card padding: p-6 md:p-8
- Section spacing: py-12 md:py-16

---

## Component Library

### Navigation
**Top Bar** (always visible):
- Height: 64px with shadow-sm
- Logo/Title on left, user actions on right
- Background: White with subtle bottom border
- Sticky positioning (top-0)

**Sidebar** (desktop only):
- Fixed width: 280px
- Navigation items with icons (Heroicons via CDN)
- Active state: Primary color background with rounded corners
- Hover: Subtle background change

### Forms
**Input Fields**:
- Height: 44px (comfortable touch target)
- Border: 1px solid border color
- Rounded corners: rounded-lg (8px)
- Focus state: 2px primary color ring
- Label above input, 8px margin-bottom
- Required asterisk in red

**Textarea**:
- Min-height: 120px
- Resize vertical only

**Primary Button**:
- Padding: px-6 py-3
- Rounded: rounded-lg
- Background: Primary color gradient
- Text: White, weight 600
- Hover: Slightly darker with transform scale(1.02)
- Shadow: shadow-md on hover

**Action Buttons (Edit/Delete)**:
- Size: 36px × 36px (icon buttons)
- Rounded: rounded-md
- Edit: Yellow background with hover darkening
- Delete: Red background with hover darkening
- Icons: Heroicons (pencil, trash)

### Data Display

**Client Table** (desktop):
- Header: Background 0 0% 96%, weight 600, uppercase text
- Rows: Alternating backgrounds (white / 0 0% 99%)
- Hover: Subtle primary color tint
- Borders: Bottom border only (border-b)
- Cell padding: px-6 py-4
- Actions column: Right-aligned with gap-2 between buttons

**Client Cards** (mobile):
- White background with border
- Padding: p-6
- Rounded: rounded-xl
- Shadow: shadow-sm
- Stack: gap-3 between info rows
- Actions: Flex row at bottom

### Search & Filter
- Input with search icon (Heroicons magnifying-glass)
- Full width on mobile, max-w-md on desktop
- Positioned above table/cards
- Real-time filter with debounce

### Modals & Overlays
**Edit Modal**:
- Backdrop: Black with 40% opacity
- Content: White card, max-w-2xl, centered
- Padding: p-8
- Close button (X) top-right
- Form inside with same styling

**Toast Notifications**:
- Position: Fixed top-right, stacked
- Success: Green background
- Error: Red background
- Duration: 3 seconds auto-dismiss
- Slide-in animation from right

---

## Animations

**Micro-interactions Only**:
- Button hover: transform scale(1.02) + shadow increase (150ms)
- Modal entrance: Fade in + scale from 0.95 (200ms)
- Toast slide: translateX(100%) to 0 (300ms)
- Row hover: Background transition (150ms)
- NO scroll animations or page transitions

---

## Responsive Behavior

**Breakpoints**:
- Mobile: < 768px (single column, card view)
- Tablet: 768px - 1024px (sidebar collapses to hamburger)
- Desktop: > 1024px (full sidebar visible)

**Mobile Adaptations**:
- Sidebar becomes slide-out drawer
- Table converts to stacked cards
- Form labels stack vertically
- Button text may hide, icons remain
- Touch targets minimum 44px

---

## Images

**No hero images needed** - This is a utility application focused on data management. Visual elements come from:
- Clean iconography (Heroicons)
- Subtle gradients in header/cards
- Data visualization (if stats added later)
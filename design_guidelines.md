# Email Forwarding Agent - Design Guidelines

## Design Approach

**Selected Approach:** Design System - Material Design 3  
**Justification:** This is a utility-focused dashboard application requiring clear information hierarchy, data tables, and form controls. Material Design 3 provides excellent patterns for monitoring tools and configuration interfaces while maintaining accessibility and clarity.

**Key Design Principles:**
- Clarity over decoration: Information must be immediately scannable
- Purposeful spacing: Group related elements, separate distinct sections
- Consistent feedback: Clear states for all user actions
- Responsive hierarchy: Desktop-optimized but mobile-accessible

---

## Core Design Elements

### A. Typography

**Font Family:** Inter (via Google Fonts CDN)

**Hierarchy:**
- Page Titles: text-3xl font-bold (30px)
- Section Headers: text-xl font-semibold (20px)
- Card Titles: text-lg font-medium (18px)
- Body Text: text-base font-normal (16px)
- Labels/Metadata: text-sm font-medium (14px)
- Timestamps/Secondary: text-xs text-gray-500 (12px)

---

### B. Layout System

**Spacing Scale:** Use Tailwind units of 2, 4, 6, and 8 as primary spacing primitives
- Component padding: p-6
- Section gaps: gap-6
- Card spacing: space-y-4
- Tight groupings: gap-2
- Generous sections: py-8

**Grid Structure:**
- Main container: max-w-7xl mx-auto px-6
- Dashboard layout: Two-column on desktop (70/30 split for main content + sidebar)
- Card grids: grid-cols-1 md:grid-cols-2 lg:grid-cols-3

---

### C. Component Library

### Dashboard Structure
**Top Navigation Bar:**
- Fixed header with application logo/title on left
- Webhook status indicator (live/inactive with pulse animation)
- User settings icon on right
- Height: h-16 with subtle bottom border

**Main Content Area:**
- Left sidebar (w-64): Navigation menu with icons for Dashboard, Domain Rules, Activity Log, Settings
- Main panel: Fluid width with max-w-6xl, contains dynamic content

### Core Components

**1. Webhook Activity Card**
- Large card at top of dashboard showing real-time webhook calls
- Display: Webhook URL with copy button, request count, last triggered timestamp
- Visual: Monospace font for URL, success/error badge indicators
- Layout: flex justify-between with icons on right

**2. Domain Rules Table**
- Clean data table with headers: Domain, Forward To, Status, Actions
- Row styling: Hover state with slight background change, alternating row backgrounds
- Inline actions: Edit and Delete icons on each row
- Add button: Prominent at top-right of table section
- Empty state: Centered illustration with "Add your first domain rule" CTA

**3. Activity Log Stream**
- Chronological list of forwarding events
- Each entry shows: Timestamp, Source Domain, Destination Email, Status (success/failed)
- Visual treatment: Timeline-style with connecting line on left, status icons
- Filtering: Dropdown for domain filter, date range picker
- Pagination: Bottom of list with simple prev/next controls

**4. Add/Edit Domain Modal**
- Centered modal (max-w-lg) with overlay backdrop
- Form fields: Domain input, Forward-to email input, Enable toggle
- Validation: Real-time with error messages below fields
- Actions: Cancel (text button) and Save (filled button) aligned right

**5. Status Indicators**
- Success: Rounded badge with subtle green treatment
- Error: Rounded badge with subtle red treatment
- Pending: Rounded badge with subtle yellow treatment
- Active/Inactive: Toggle switches for enable/disable states

**6. Configuration Cards**
- Grid of configuration options (SendGrid status, webhook settings)
- Icon + Title + Description layout
- Click to expand/edit inline or open modal
- Subtle border and hover state

### Forms & Inputs
- Input fields: Outlined style with labels above, rounded-lg borders
- Focus states: Border emphasis without color (use border-width change)
- Helper text: Below input in small text
- Buttons: Rounded-lg with consistent padding (px-6 py-3)
- Primary actions: Filled buttons with medium font-weight
- Secondary actions: Outlined buttons
- Destructive actions: Red-tinted outlined buttons

### Navigation
- Sidebar menu items: flex items-center with icon (h-5 w-5) + label, padding py-3 px-4
- Active state: Subtle background treatment with left border accent
- Hover state: Slight background change

---

### D. Animations

**Use Sparingly - Only Where Functional:**
- Webhook status pulse: Subtle animation on active indicator
- Toast notifications: Slide in from top-right for success/error messages (duration: 3s)
- Modal enter/exit: Fade in backdrop, scale modal from 95% to 100%
- Table row actions: Fade in action icons on row hover
- No scroll-triggered animations or decorative effects

---

## Dashboard Layout Specifications

**Main Dashboard View:**
1. Top: Webhook status card (full width)
2. Middle row: Two-column grid
   - Left: Domain rules table (2/3 width)
   - Right: Quick stats cards (1/3 width) - Total forwards today, Success rate, Active domains
3. Bottom: Activity log (full width, max height with internal scroll)

**Settings Page:**
- Single column, max-w-3xl
- Grouped sections: SendGrid Configuration, Webhook Settings, Notification Preferences
- Each section in separate card with clear headers

---

## Accessibility Standards

- All interactive elements have min-height of h-11 (44px)
- Form labels always visible and associated
- Focus indicators on all interactive elements (ring treatment)
- Sufficient contrast ratios (minimum 4.5:1 for text)
- Keyboard navigation support throughout
- ARIA labels on icon-only buttons

---

## Images

**No hero images required** - This is a utility dashboard focused on data and functionality. Use icons (Material Icons via CDN) throughout for navigation, status indicators, and actions. Dashboard should feel clean and professional without decorative imagery.
# MyStay Design Guidelines

## Design Approach

**Hybrid Reference Strategy**: Draw from Airbnb's hospitality-focused guest experience combined with Linear's clean task management for staff interfaces. This creates trust and warmth for guests while maintaining operational efficiency for staff.

## Typography System

**Font Families** (Google Fonts):
- Primary: Inter (400, 500, 600, 700) - UI elements, body text
- Accent: Playfair Display (600, 700) - Marketing headings, brand moments

**Type Scale**:
- Hero Display: text-5xl/text-6xl (Playfair Display, font-bold)
- Page Titles: text-3xl/text-4xl (Inter, font-semibold)
- Section Headers: text-2xl (Inter, font-semibold)
- Card Headers: text-xl (Inter, font-medium)
- Body Text: text-base (Inter, font-normal)
- Labels/Captions: text-sm (Inter, font-medium)
- Metadata: text-xs (Inter, font-normal)

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- Component padding: p-4, p-6, p-8
- Section spacing: py-12, py-16, py-20
- Element gaps: gap-4, gap-6, gap-8
- Grid gutters: gap-6 (mobile), gap-8 (desktop)

**Container Strategy**:
- Max-width: max-w-7xl for main content areas
- Forms/Cards: max-w-2xl centered
- Dashboard grids: full-width with internal max-w-7xl

## Component Library

### Guest Mobile App Components

**Welcome/Check-in Screen**:
- Full-width hero image with hotel property view (h-96)
- Overlaid welcome card with frosted glass effect (backdrop-blur-xl)
- Reservation lookup via QR scanner or confirmation number input
- Guest name display with loyalty tier badge

**Service Request Cards**:
- Icon-led design (Heroicons outline style)
- Request types: Housekeeping, Maintenance, Concierge, Room Service
- Each card: icon (w-12 h-12), title (text-lg), description (text-sm), action button
- Grid layout: grid-cols-2 gap-4 (mobile), grid-cols-4 gap-6 (tablet+)

**Messaging Interface**:
- Chat bubble design with timestamps
- Guest messages: align right, rounded-2xl rounded-tr-sm
- Staff messages: align left, rounded-2xl rounded-tl-sm
- Input bar: fixed bottom with shadow-lg, p-4
- VoIP call button: prominent, rounded-full, w-14 h-14

**Room Controls Panel** (if smart devices available):
- Segmented sections: Lighting, Climate, Entertainment, Blinds
- Toggle switches with labels and current state
- Slider controls for dimmable lights and temperature
- Quick scene buttons: "Good Morning", "Movie Time", "Goodnight"

### Staff Dashboard Components

**Navigation**:
- Persistent sidebar (w-64) on desktop
- Collapsed drawer on mobile
- Sections: Dashboard, Requests, Messages, Calls, Analytics, Settings
- Active state: subtle accent with icon emphasis

**Request Queue**:
- Kanban-style columns: New, In Progress, Completed
- Each request card includes: Room number (text-2xl font-bold), Request type badge, Timestamp, Guest name, Priority indicator, Assigned staff avatar
- Drag-and-drop between columns
- Filter bar: Department, Priority, Date range

**Call Log Panel**:
- List view with alternating row treatment
- Columns: Time, Room, Guest Name, Duration, Staff Member, Notes button
- Search and date filter at top
- Click to expand for call notes and follow-up actions

**Analytics Dashboard**:
- KPI cards in grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- Each KPI: Large number (text-4xl font-bold), Label (text-sm), Trend indicator with icon
- Charts section below: Response time graph, Request volume by department, Completion rates
- Date range selector: Last 7 days, 30 days, 90 days

### Form Elements

**Input Fields**:
- Height: h-12 for text inputs, h-24 for textareas
- Padding: px-4 py-3
- Border radius: rounded-lg
- Label above input (text-sm font-medium, mb-2)
- Helper text below (text-xs)
- Error states with inline icon and message

**Buttons**:
- Primary CTA: h-12, px-8, rounded-lg, font-medium
- Secondary: h-12, px-6, rounded-lg, border-2
- Icon buttons: w-10 h-10, rounded-full
- Disabled state: reduced opacity, cursor-not-allowed

**Cards**:
- Standard padding: p-6
- Border radius: rounded-xl
- Subtle shadow: shadow-sm, hover:shadow-md transition
- Header with icon or image, body content, action footer

## Images

**Hero Image** (Guest App Welcome):
- Full-width luxury hotel lobby or property exterior
- Height: h-96 (mobile), h-[32rem] (desktop)
- Overlay gradient from transparent to semi-opaque for text readability
- Welcome card positioned center-bottom with backdrop-blur-xl

**Staff Profile Avatars**:
- Circular: w-10 h-10 (list views), w-16 h-16 (profiles)
- Fallback to initials on colored background if no photo

**Request Type Icons**:
- Use Heroicons for consistency
- Size: w-6 h-6 in cards, w-8 h-8 in feature grids

**Empty States**:
- Illustrative icons (w-24 h-24) with supporting text
- Centered layout with max-w-md

## Interactions & States

**Loading States**:
- Skeleton screens for content loading
- Spinner for action feedback (w-5 h-5 animate-spin)

**Transitions**:
- Standard duration: duration-200
- Smooth easing: ease-in-out
- Apply to: opacity, transform, shadow, border changes

**Hover States**:
- Cards: lift with shadow-md
- Buttons: slight scale or opacity shift
- Links: underline decoration

**Active/Selected States**:
- Highlight with subtle background treatment
- Bold or semibold font weight
- Icon color change or fill

## Accessibility

- Minimum touch targets: 44x44px (h-11 w-11 minimum)
- Color contrast ratios meet WCAG AA standards
- Form labels associated with inputs
- Focus rings visible and prominent (ring-2 ring-offset-2)
- ARIA labels for icon-only buttons
- Semantic HTML throughout (nav, main, article, aside)
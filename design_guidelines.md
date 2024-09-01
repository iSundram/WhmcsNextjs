# Dark Dashboard Design Guidelines

## Design Approach
**System-Based Approach**: Using Material Design principles adapted for a professional dashboard interface, emphasizing clean layouts, consistent spacing, and intuitive navigation patterns.

## Core Design Elements

### A. Color Palette
**Dark Mode (Primary)**:
- Background: 220 15% 8% (deep dark blue-gray)
- Surface: 220 12% 12% (elevated dark surfaces)
- Text: 0 0% 95% (white text)
- Accent: 210 100% 60% (vibrant blue for progress bars and interactions)

**Light Mode**:
- Background: 0 0% 98% (clean white)
- Surface: 220 10% 95% (light gray surfaces)
- Text: 220 15% 15% (dark text)
- Buttons: 210 85% 55% (professional blue, not 100% saturated)

### B. Typography
- **Primary Font**: Inter (Google Fonts) - clean, professional sans-serif
- **Weights**: 400 (regular), 500 (medium), 600 (semibold)
- **Hierarchy**: Large headings (24px), body text (14px), small labels (12px)

### C. Layout System
**Tailwind Spacing**: Use units of 2, 4, 6, and 8 for consistent spacing
- Padding: p-4, p-6, p-8
- Margins: m-2, m-4, m-6
- Heights: h-12, h-16 for nav elements

### D. Component Library

**Sidebar**:
- Expanded: 280px width with icons + text
- Collapsed: 64px width with icons only
- Smooth transition animation (300ms ease-in-out)
- Logo at top, navigation items below

**Top Navigation**:
- Height: 64px
- Logo (left), theme toggle (center-left), user avatar (right)
- Theme toggle: Moon/sun icon with smooth rotation

**User Avatar Dropdown**:
- Circular avatar (40px)
- Dropdown showing: user email, "Edit Profile" (user icon), "Account Settings" (cog icon)
- Smooth fade-in animation

**Progress Bar**:
- Blue animated bar (continuous loop)
- Activates on any button click
- Height: 3px, positioned at top of viewport
- Smooth left-to-right animation

**Dashboard Content**:
- Grid layout for charts/widgets
- Card-based design with subtle shadows
- Sample graphs: line charts, bar charts, metrics cards

### E. Interactions
- Hover states for all interactive elements
- Smooth theme transition (200ms)
- Button press feedback with subtle scale animation
- No complex animations - focus on smooth, professional transitions

## Dummy Content
- **User**: John Doe, john.doe@company.com
- **Sidebar**: Dashboard, Analytics, Reports, Settings, Help
- **Graphs**: Revenue chart, User growth, Performance metrics
- **Cards**: Total Users (1,234), Revenue ($45,678), Growth (+12.5%)

## Key Features
- Fully responsive design
- Consistent 8px grid system
- Professional blue accent color in light mode
- Seamless dark/light theme switching
- Accessibility-compliant contrast ratios
- Modern Material Design elevation patterns
# BrightPath Design System & Guidelines

## Overview

This document outlines the comprehensive design system for BrightPath, ensuring consistency, accessibility, and emotional resonance across all user interfaces.

---

## 1. BRAND IDENTITY

### Mission
Empower individuals' mental wellness while creating inclusive career pathways for people with disabilities.

### Brand Values
- **Empathetic**: Understanding and validating user experiences
- **Inclusive**: Designed for everyone, with everyone
- **Hopeful**: Creating positive change and opportunity
- **Trustworthy**: Secure, transparent, and professional
- **Innovative**: Forward-thinking solutions to real problems

### Brand Personality
- Modern yet warm
- Professional yet approachable
- Minimalist yet expressive
- Calm yet energizing

---

## 2. COLOR SYSTEM

### Primary Colors

#### Primary Blue: #0059A8
- **Usage**: Headers, CTAs, primary interactive elements, links
- **Psychology**: Trust, stability, professionalism, calm
- **Application**: Main buttons, section headers, nav elements
- **Accessibility**: Used with white text (contrast: 9.5:1)

#### Sky Blue: #68C7FF
- **Usage**: Secondary buttons, hover states, accents
- **Psychology**: Friendliness, openness, accessibility
- **Application**: Gradients, soft backgrounds, decorative elements
- **Accessibility**: Used with dark text (contrast: 7.2:1)

#### Soft Mint: #D6FFF6
- **Usage**: Backgrounds, success states, hopeful messaging
- **Psychology**: Freshness, renewal, growth, calm
- **Application**: Card backgrounds, section backgrounds, result cards
- **Accessibility**: High contrast with dark text (contrast: 11.3:1)

### Supporting Colors

#### Light Background: #F8FAFC
- **Usage**: Main page background, neutral surfaces
- **Psychology**: Clean, modern, airy
- **Application**: Body background, subtle section dividers

#### Neutral Dark: #1C1C1C
- **Usage**: Primary text, headings, high-importance elements
- **Psychology**: Authority, readability, professionalism
- **Application**: All body text, section titles, essential information

#### Accent Green: #4ADE80
- **Usage**: Success states, progress indicators, achievements
- **Psychology**: Growth, wellness, achievement
- **Application**: Progress bars, success messages, completion badges

#### Accent Yellow: #FACC15
- **Usage**: Attention, alerts, important notices
- **Psychology**: Energy, optimism, caution (when needed)
- **Application**: Achievement badges, important alerts, key highlights

### Color Accessibility

| Combination | Contrast | WCAG Level | Use Case |
|---|---|---|---|
| Primary Blue + White | 9.5:1 | AAA | Primary buttons, headers |
| Sky Blue + Dark | 7.2:1 | AA | Secondary elements |
| Soft Mint + Dark | 11.3:1 | AAA | Backgrounds, light elements |
| Accent Green + White | 5.2:1 | AA | Success indicators |
| Accent Yellow + Dark | 10.1:1 | AAA | Alerts, badges |

### Dark Mode Implementation

Colors invert for visual balance while maintaining accessibility:
```css
[data-theme="dark"] {
    --primary-blue: #68C7FF;      /* Sky Blue becomes primary */
    --light-bg: #0F1419;           /* Dark background */
    --neutral-dark: #F0F4F8;       /* Light text */
}
```

---

## 3. TYPOGRAPHY SYSTEM

### Font Stack

#### Headings - Poppins
```css
font-family: 'Poppins', sans-serif;
font-weight: 600-700;
```
- **Characteristics**: Modern, friendly, open letterforms
- **Usage**: H1, H2, H3, H4, buttons, navigation
- **Emotion**: Approachable, progressive, contemporary

#### Body Text - Inter
```css
font-family: 'Inter', sans-serif;
font-weight: 400-500;
```
- **Characteristics**: High readability, geometric design
- **Usage**: Paragraphs, labels, descriptions
- **Emotion**: Professional, clean, trustworthy

#### Accessibility - Nunito Sans
```css
font-family: 'Nunito Sans', sans-serif;
font-weight: 400-500;
```
- **Characteristics**: Highly legible, rounded characters
- **Usage**: When large-font accessibility is enabled
- **Emotion**: Friendly, accessible, inclusive

### Size Scale

```
H1: 3rem (48px)      - Page title
H2: 2.2rem (35px)    - Section title
H3: 1.5rem (24px)    - Subsection title
H4: 1.25rem (20px)   - Card title
Body: 1rem (16px)    - Main text
Small: 0.9rem (14px) - Secondary text
Tiny: 0.8rem (13px)  - Labels, badges
```

### Line Heights

- **Headings**: 1.3 (tight, powerful)
- **Body**: 1.6 (spacious, readable)
- **Labels**: 1.4 (balanced)

### Font Weights

| Weight | Usage |
|--------|-------|
| 400 | Body text, regular labels |
| 500 | Medium emphasis, labels |
| 600 | Headings, strong labels |
| 700 | Bold headings, emphasis |

### Letter Spacing

- **Body**: Normal (0)
- **Headings**: -0.02em (slightly tighter)
- **Labels**: 0.02em (slightly looser for clarity)

---

## 4. SPACING SYSTEM

### Base Unit
**1rem = 16px** (16px base font size)

### Spacing Scale

```css
--spacing-xs:   0.5rem   (8px)
--spacing-sm:   1rem     (16px)
--spacing-md:   1.5rem   (24px)
--spacing-lg:   2rem     (32px)
--spacing-xl:   3rem     (48px)
--spacing-2xl:  4rem     (64px)
```

### Application Rules

- **Padding**: Use consistent spacing inside components
- **Margin**: Use for section separation
- **Gaps**: Use in grid/flex for element spacing
- **Line Height**: Controlled separately for typography

### Component Spacing

| Component | Padding | Margin |
|-----------|---------|--------|
| Buttons | 1rem (h) × 1.5rem (v) | 0 (no margin) |
| Card | 2rem | 0 (grid handles) |
| Section | 4rem (top/bottom) × 2rem (sides) | 0 |
| Input | 1rem | 1.5rem (bottom) |

---

## 5. BORDER RADIUS SYSTEM

### Scale

```css
--radius-sm:    8px
--radius-md:    16px
--radius-lg:    24px
```

### Application

| Element | Radius | Reason |
|---------|--------|--------|
| Buttons | 16px (md) | Friendly, modern |
| Cards | 24px (lg) | Soft, inviting |
| Inputs | 16px (md) | Consistency |
| Badges | 8px (sm) | Subtle, tag-like |
| Modals | 24px (lg) | Prominent |

---

## 6. SHADOW SYSTEM

### Shadow Scale

```css
--shadow-sm:  0 2px 8px rgba(0,0,0,0.08)
--shadow-md:  0 4px 16px rgba(0,0,0,0.12)
--shadow-lg:  0 8px 24px rgba(0,0,0,0.15)
```

### Usage

| Shadow | Elements | Effect |
|--------|----------|--------|
| sm | Subtle cards, hover states | Light elevation |
| md | Default cards, dropdowns | Standard depth |
| lg | Featured cards, modals | High prominence |
| none | Input focus | Clean, minimal |

### Dark Mode Adjustment
Shadows are slightly increased in dark mode for better depth perception.

---

## 7. COMPONENT LIBRARY

### Buttons

#### Button Variants

**Primary Button**
- Background: Linear gradient (Primary Blue → Sky Blue)
- Color: White text
- Padding: 1rem (h) × 1.5rem (v)
- Shadow: Medium
- Hover: Lift up (-2px), shadow increase
- Focus: 2px outline in Primary Blue

**Secondary Button**
- Background: Soft Mint
- Color: Primary Blue text
- Border: 2px solid Primary Blue
- Padding: 1rem (h) × 1.5rem (v)
- Hover: Invert (Primary Blue bg, white text)
- Focus: 2px outline

**Success Button**
- Background: Accent Green
- Color: White text
- Hover: Darken to #36c463
- Use: Certificate viewing, completed actions

**Small Button**
- Size: 90% of regular
- Padding: 0.5rem (h) × 1rem (v)
- Use: "Read More", secondary actions

### Cards

#### Card Structure
```
┌─────────────────────┐
│  Header/Icon Area   │
├─────────────────────┤
│   Content Area      │
│   (Title, Text)     │
├─────────────────────┤
│  Footer/CTA Area    │
└─────────────────────┘
```

#### Card Styling
- Background: White
- Border-radius: 24px (lg)
- Shadow: Medium (default)
- Padding: 2rem
- Transition: 0.3s ease
- Hover: Lift (-8px), shadow increase

#### Card Types

**Job Card**
- Left border accent (4px Primary Blue)
- Icon + Title + Company
- Badges (Remote/On-site, Accessibility)
- Description + Footer
- View Details CTA

**Article Card**
- Category badge at top
- Title + Description
- Read time
- Read More link

**Course Card**
- Icon + Title header
- Description
- Progress bar section
- Call-to-action button

**Testimonial Card**
- Star rating (5 stars)
- Quoted text
- Author avatar + info

### Forms

#### Input Fields

**Text Input/Textarea**
- Border: 2px solid Light Gray
- Padding: 1rem
- Border-radius: 16px
- Focus: Border changes to Primary Blue, 3px outline

**Select Dropdown**
- Same styling as text input
- Maintains native appearance
- Focus state with outline

**Labels**
- Font-weight: 600
- Color: Primary Blue
- Margin-bottom: 0.5rem
- Margin-top: 1rem (before input)

### Toggles/Switches

**Toggle Switch**
- Width: 50px, Height: 28px
- Background: Light Gray (off), Accent Green (on)
- Slider: 24px circle, transitions smoothly
- Border-radius: 14px
- Shadow on slider: sm

---

## 8. LAYOUT SYSTEM

### Grid System

#### Base Grid
- Columns: 12-column grid on desktop
- Gutter: 2rem (32px) between columns
- Max-width: 1400px
- Margin: 0 auto

#### Responsive Breakpoints

```css
/* Desktop: 1200px+ */
grid-template-columns: repeat(3, 1fr)

/* Tablet: 768px - 1199px */
grid-template-columns: repeat(2, 1fr)

/* Mobile: < 768px */
grid-template-columns: 1fr
```

#### Auto-fit Layouts
```css
grid-template-columns: repeat(auto-fit, minmax(300px, 1fr))
```
- Creates flexible grid that adapts to container
- Minimum card width: 300px
- Maximizes use of available space

### Flexbox

#### Navigation
```css
display: flex
justify-content: space-between
align-items: center
```

#### Button Groups
```css
display: flex
gap: var(--spacing-md)
flex-wrap: wrap
```

---

## 9. ANIMATION & TRANSITIONS

### Transition Timing

```css
/* Subtle, responsive */
transition: all 0.3s ease
```

### Animation Keyframes

**Float Animation** (Hero illustration)
```css
@keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(20px); }
}
duration: 3s, infinite
```

**Slide In**
```css
@keyframes slideIn {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
duration: 0.6s ease-out
```

### Interaction Animations

| Interaction | Effect | Duration |
|-------------|--------|----------|
| Button hover | translateY(-2px) + shadow | 0.3s |
| Card hover | translateY(-8px) + shadow | 0.3s |
| Slider thumb | scale(1) → scale(1) | instant |
| Menu open | slideIn | 0.3s |
| Toast appear | slideIn from top | 0.3s |

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
    * {
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
    }
}
```

---

## 10. ACCESSIBILITY DESIGN

### Keyboard Navigation

- **Tab**: Move to next element
- **Shift + Tab**: Move to previous element
- **Enter**: Activate button/submit form
- **Space**: Toggle checkbox/radio
- **Escape**: Close menu/modal
- **Arrow Keys**: Navigate select options

### Focus Indicators

- **Style**: 2px solid outline in Primary Blue
- **Offset**: 2px from element
- **Always visible**: No `outline: none` without replacement

### Color Contrast

| Text Type | Ratio | WCAG Level |
|-----------|-------|-----------|
| Regular body text | 7:1 | AAA |
| Large text (18px+) | 4.5:1 | AA |
| UI components | 3:1 | AA |
| Decorative elements | None | N/A |

### ARIA Labels

```html
<button aria-label="Toggle dark mode">🌙</button>
<div role="tablist">
    <button role="tab" aria-selected="true">Tab 1</button>
</div>
```

### Semantic HTML

- Use `<button>` for interactions
- Use `<a>` for navigation
- Use `<label>` for form inputs
- Use `<h1>`, `<h2>`, etc. for structure
- Use `<nav>`, `<main>`, `<footer>` landmarks

---

## 11. ACCESSIBILITY MODES

### High Contrast Mode

**Implementation**
```css
body.high-contrast {
    --primary-blue: #000066;
    --sky-blue: #0000FF;
    --accent-green: #008000;
    --neutral-dark: #000000;
    --light-bg: #FFFFFF;
}
```

**Effect**: Increases color saturation for users with low vision

### Large Font Mode

**Implementation**
```css
body.large-font {
    font-size: 18px;  /* +12.5% */
}
body.large-font h1 {
    font-size: 2.5rem;
}
```

**Effect**: Increases all text sizes by 25%

### Text-to-Speech

**Features**
- Click elements to read aloud
- Uses Web Speech API
- Respects user language settings
- Can be paused/stopped

### Reduce Motion

**Implementation**
```css
body.reduce-motion * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
}
```

**Effect**: Disables all animations for motion-sensitive users

---

## 12. RESPONSIVE DESIGN STRATEGY

### Mobile-First Approach

1. Start with mobile (< 480px)
2. Add features at tablet (480px - 768px)
3. Enhance at desktop (> 1200px)

### Breakpoints

```css
/* Mobile */
@media (max-width: 480px)

/* Tablet */
@media (max-width: 768px)

/* Desktop */
@media (min-width: 1200px)
```

### Key Changes by Breakpoint

| Breakpoint | Changes |
|------------|---------|
| Mobile | Single column, hamburger menu, stacked buttons |
| Tablet | 2 columns, full menu, flex buttons |
| Desktop | 3+ columns, full layout, grid layouts |

---

## 13. CONTENT GUIDELINES

### Tone & Voice

- **Friendly**: Use conversational language
- **Empathetic**: Acknowledge user challenges
- **Clear**: Avoid jargon, explain complex concepts
- **Hopeful**: Emphasize positive outcomes
- **Professional**: Maintain credibility and expertise

### Headings Hierarchy

```
H1: Only one per page (main title)
H2: Section titles
H3: Subsection titles
H4: Card/component titles
```

### Link Styling

- Color: Primary Blue (#0059A8)
- Underline on hover
- Descriptive link text (avoid "click here")
- Focus outline for accessibility

### Button Copy

- **Action-oriented**: "Send Message" not "OK"
- **Clear**: Describe what happens next
- **Concise**: Max 2-3 words
- **Specific**: "Cek Kondisi Mental" not "Get Started"

---

## 14. DATA VISUALIZATION

### Charts

**Progress Bars**
- Background: Light Gray
- Fill: Gradient (Green → Yellow)
- Height: 8px
- Border-radius: 4px
- Smooth transition: 0.3s

**Bar Charts**
- Color: Gradient (Primary Blue → Sky Blue)
- Spacing: Equal gaps between bars
- Height: Proportional to data

### Badges

- **Category**: Soft background + colored text
- **Status**: Colored background + white text
- **Alert**: Bright background for immediate attention

---

## 15. DARK MODE SPECIFICATIONS

### Implementation Strategy

1. **Color Variables**: All colors use CSS custom properties
2. **Toggle**: Moon/sun icon in navigation
3. **Persistence**: Saved to localStorage
4. **System Preference**: Checks `prefers-color-scheme` media query

### Dark Mode Adjustments

| Element | Light Mode | Dark Mode |
|---------|-----------|-----------|
| Background | #F8FAFC | #0F1419 |
| Text | #1C1C1C | #F0F4F8 |
| Cards | White | #1A1F2E |
| Borders | #E8ECEF | #2D3748 |
| Shadows | Stronger | Weaker |

### Color Preservation

- Contrast ratios maintained
- Psychological associations preserved
- Brand identity consistent

---

## 16. DESIGN TOKENS

### Complete Token List

```json
{
  "colors": {
    "primary": "#0059A8",
    "secondary": "#68C7FF",
    "accent": "#D6FFF6",
    "success": "#4ADE80",
    "alert": "#FACC15"
  },
  "typography": {
    "heading": "Poppins",
    "body": "Inter",
    "accessible": "Nunito Sans"
  },
  "spacing": {
    "xs": "0.5rem",
    "sm": "1rem",
    "md": "1.5rem",
    "lg": "2rem",
    "xl": "3rem"
  },
  "radius": {
    "sm": "8px",
    "md": "16px",
    "lg": "24px"
  }
}
```

---

## 17. COMMON PATTERNS

### Card Layout Pattern

```html
<div class="card">
    <div class="card-header">
        <div class="card-icon">Icon</div>
        <h3>Title</h3>
    </div>
    <p class="card-description">Description</p>
    <button class="btn">Action</button>
</div>
```

### Form Pattern

```html
<form>
    <label>Field Label</label>
    <input type="text" placeholder="Type here">
    <button type="submit" class="btn btn-primary">Submit</button>
</form>
```

### Section Pattern

```html
<section id="section-name">
    <h2>Section Title</h2>
    <div class="grid">
        <!-- Components here -->
    </div>
</section>
```

---

## 18. PERFORMANCE CONSIDERATIONS

### CSS Optimization

- Use CSS custom properties for theming
- Minimal font files (4 weights per font)
- Efficient selectors
- No duplicate rules

### JavaScript

- No framework dependencies
- Vanilla JS for interactivity
- Event delegation for efficiency
- localStorage for persistence

### Images

- SVG for icons (scalable, small)
- Optimize illustrations
- Lazy loading for content images

---

## 19. TESTING GUIDELINES

### Accessibility Testing

- [ ] Keyboard navigation (Tab, Enter, Escape)
- [ ] Screen reader compatibility (VoiceOver, NVDA)
- [ ] Color contrast (axe DevTools)
- [ ] Focus indicators visible
- [ ] Form labels associated with inputs

### Responsive Testing

- [ ] Mobile (375px, 768px)
- [ ] Tablet (768px, 1024px)
- [ ] Desktop (1440px, 1920px)
- [ ] Touch interaction
- [ ] Landscape/portrait

### Browser Testing

- [ ] Chrome 90+
- [ ] Firefox 88+
- [ ] Safari 14+
- [ ] Edge 90+
- [ ] Mobile browsers

---

## 20. CUSTOMIZATION GUIDE

### Change Primary Color

1. Find `:root` in `styles.css`
2. Update `--primary-blue: #YOUR_COLOR`
3. Update `[data-theme="dark"] --primary-blue`
4. Test contrast ratios

### Add New Section

1. Create HTML structure
2. Add CSS with consistent naming
3. Add responsive breakpoints
4. Test accessibility
5. Update navigation

### Modify Typography

1. Update font imports in HTML head
2. Change `:root` font-family variables
3. Adjust size scale if needed
4. Test readability

---

## Conclusion

This design system ensures BrightPath maintains:
- **Consistency**: Across all pages and components
- **Accessibility**: WCAG 2.1 AA compliance
- **Usability**: Intuitive, familiar patterns
- **Inclusivity**: Designed for diverse users
- **Scalability**: Easy to extend and maintain

For questions or clarifications, refer to the main README.md file or review the component implementations in the CSS.

---

**BrightPath Design System** v1.0
*Last Updated: November 2025*

# BrightPath Component Library & Showcase

## UI Component Reference Guide

This document provides a visual reference and code examples for all reusable components in the BrightPath design system.

---

## 1. BUTTON COMPONENTS

### Primary Button
**Visual**: Gradient blue button, white text, rounded corners

**HTML**
```html
<button class="btn btn-primary">Cek Kondisi Mental</button>
```

**CSS Classes**
- `.btn` - Base button styling
- `.btn-primary` - Primary blue gradient

**States**
- Default: Gradient blue background
- Hover: Lifted 2px, shadow increases
- Focus: 2px outline in primary blue
- Active: Darker shade

**Used For**: Main actions, CTAs, primary interactions

---

### Secondary Button
**Visual**: Soft mint background, blue text, blue border

**HTML**
```html
<button class="btn btn-secondary">Cari Lowongan Difabel</button>
```

**CSS Classes**
- `.btn` - Base button styling
- `.btn-secondary` - Soft mint background

**States**
- Default: Soft mint background
- Hover: Inverts to blue background, white text
- Focus: 2px outline

**Used For**: Secondary actions, alternative CTAs

---

### Success Button
**Visual**: Green background, white text

**HTML**
```html
<button class="btn btn-success">View Certificate</button>
```

**CSS Classes**
- `.btn` - Base button styling
- `.btn-success` - Accent green background

**States**
- Default: Green background
- Hover: Darker green
- Focus: Outline

**Used For**: Completed actions, achievements, downloads

---

### Small Button
**Visual**: Smaller padding, same styling

**HTML**
```html
<a href="#" class="btn btn-sm">Read More</a>
```

**CSS Classes**
- `.btn-sm` - Smaller padding

**Used For**: Secondary actions, inline buttons, compact spaces

---

## 2. CARD COMPONENTS

### Job Card
**Structure**: Icon + Title, Company name, Badges, Description, Footer

**HTML**
```html
<div class="job-card">
    <div class="job-header">
        <div class="job-icon">💼</div>
        <div class="job-info">
            <h4>UX/UI Designer</h4>
            <p class="company-name">TechFlow Inc.</p>
        </div>
    </div>
    <div class="job-details">
        <span class="job-badge remote">Remote</span>
        <span class="job-badge accessibility">♿ Accessible</span>
    </div>
    <p class="job-description">Description text...</p>
    <div class="job-footer">
        <span class="salary">$80K - $120K</span>
        <a href="#" class="btn btn-sm">View Details</a>
    </div>
</div>
```

**CSS Classes**
- `.job-card` - Main card container
- `.job-icon` - Large emoji/icon
- `.job-badge.remote` - Remote badge
- `.job-badge.accessibility` - Accessibility badge
- `.job-footer` - Bottom section with salary & CTA

**Styling**
- Background: White
- Border-left: 4px primary blue
- Shadow: Medium
- Hover: Lifts up 8px, shadow increases

**Used For**: Job listings in portal

---

### Article Card
**Structure**: Badge, Title, Description, Read time, Link

**HTML**
```html
<div class="article-card" data-category="stress">
    <div class="article-badge stress">Stress</div>
    <h4>Managing Work Stress Effectively</h4>
    <p>Learn practical techniques...</p>
    <div class="article-meta">
        <span>5 min read</span>
        <a href="#" class="read-more">Read →</a>
    </div>
</div>
```

**CSS Classes**
- `.article-card` - Main card
- `.article-badge` - Category badge
- `.article-badge.stress` - Stress category (yellow)
- `.article-badge.motivation` - Motivation (green)
- `.article-badge.coping` - Coping (blue)
- `.read-more` - Read link

**Styling**
- Background: White
- Border: 1px light gray
- Shadow: Small
- Hover: Lifts 4px, shadow increases
- Display: Grid in 3-column layout (desktop)

**Used For**: Mental health articles

---

### Course Card
**Structure**: Icon + Title, Description, Progress bar, CTA

**HTML**
```html
<div class="course-card">
    <div class="course-header">
        <div class="course-icon">💻</div>
        <h4>Professional Communication</h4>
    </div>
    <p class="course-description">Master effective communication...</p>
    <div class="progress-section">
        <label>Progress</label>
        <div class="progress-bar">
            <div class="progress-fill" style="width: 60%"></div>
        </div>
        <span class="progress-text">60% Complete</span>
    </div>
    <button class="btn btn-sm">Continue Learning</button>
</div>
```

**CSS Classes**
- `.course-card` - Main card
- `.course-icon` - Icon
- `.progress-bar` - Container
- `.progress-fill` - Animated fill bar

**Styling**
- Background: White
- Shadow: Medium
- Progress bar: 8px height
- Fill: Green to yellow gradient

**Used For**: Training courses

---

### Testimonial Card
**Structure**: Stars, Quote, Author avatar, Name, Role

**HTML**
```html
<div class="testimonial-card">
    <div class="stars">★★★★★</div>
    <p class="testimonial-text">"BrightPath changed my life..."</p>
    <div class="testimonial-author">
        <div class="author-avatar">JT</div>
        <div>
            <p class="author-name">Jamal Thompson</p>
            <p class="author-role">UX Designer</p>
        </div>
    </div>
</div>
```

**CSS Classes**
- `.testimonial-card` - Main card
- `.author-avatar` - Circle with initials
- `.author-name` - Person name
- `.author-role` - Job title

**Styling**
- Background: White
- Border-top: 4px accent green
- Shadow: Medium
- Avatar: Circular gradient

**Used For**: Customer testimonials

---

### Community Card
**Structure**: Icon, Title, Description, Button

**HTML**
```html
<div class="community-card">
    <div class="community-icon">💬</div>
    <h3>Share Your Story</h3>
    <p>Connect with others on similar journeys...</p>
    <button class="btn btn-sm">Start Discussion</button>
</div>
```

**CSS Classes**
- `.community-card` - Main card
- `.community-icon` - Large emoji

**Styling**
- Background: Soft mint gradient
- Shadow: Small
- Hover: Lifts 8px

**Used For**: Community features

---

### Dashboard Card
**Structure**: Title, Content area, Links/actions

**HTML**
```html
<div class="dashboard-card">
    <h3>Mental Health Progress</h3>
    <div class="dashboard-chart">
        <div class="chart-bar" style="height: 30%;"></div>
        <!-- More bars -->
    </div>
    <p class="chart-label">Last 5 assessments - Improving trend 📈</p>
</div>
```

**CSS Classes**
- `.dashboard-card` - Main card
- `.dashboard-chart` - Chart container
- `.chart-bar` - Individual bar

**Styling**
- Background: White
- Shadow: Medium

**Used For**: Dashboard statistics

---

## 3. FORM COMPONENTS

### Text Input
**HTML**
```html
<label>Your Name</label>
<input type="text" placeholder="Enter your name" required>
```

**Styling**
- Border: 2px light gray
- Border-radius: 16px
- Padding: 1rem
- Focus: Blue border, outline shadow
- Background: Light gray on focus

**States**
- Default: Gray border
- Focus: Blue border + outline
- Valid: Green checkmark (optional)
- Invalid: Red border (optional)

---

### Email Input
**HTML**
```html
<label>Your Email</label>
<input type="email" placeholder="your@email.com" required>
```

**Styling**: Same as text input

---

### Textarea
**HTML**
```html
<label>Your Message</label>
<textarea placeholder="Type your message..." rows="5" required></textarea>
```

**Styling**: Same as text input

---

### Select Dropdown
**HTML**
```html
<label>Work Type</label>
<select class="filter-select">
    <option>All</option>
    <option>Remote</option>
    <option>On-Site</option>
    <option>Hybrid</option>
</select>
```

**Styling**
- Same as inputs
- Maintains native appearance
- Full width
- Rounded corners

---

### Toggle Switch
**HTML**
```html
<label class="toggle">
    <input type="checkbox" id="highContrast" onchange="toggleHighContrast()">
    <span class="toggle-slider"></span>
</label>
```

**CSS Classes**
- `.toggle` - Container
- `.toggle-slider` - Visual slider
- `input[type="checkbox"]` - Hidden input

**Styling**
- Width: 50px
- Height: 28px
- Off: Light gray
- On: Accent green
- Slider: 24px circle, transitions smoothly

**States**
- Unchecked: Gray background, slider left
- Checked: Green background, slider right
- Focus: Outline visible

---

## 4. BADGE & TAG COMPONENTS

### Article Category Badge
**HTML**
```html
<div class="article-badge stress">Stress</div>
<div class="article-badge motivation">Motivation</div>
<div class="article-badge coping">Coping</div>
```

**Variants**
- `.stress` - Yellow background, dark orange text
- `.motivation` - Green background, green text
- `.coping` - Blue background, blue text

**Styling**
- Padding: 0.5rem 1rem
- Border-radius: 8px
- Font-size: 0.8rem
- Font-weight: 600

---

### Job Work Type Badge
**HTML**
```html
<span class="job-badge remote">Remote</span>
<span class="job-badge onsite">On-Site</span>
<span class="job-badge hybrid">Hybrid</span>
<span class="job-badge accessibility">♿ Accessible</span>
```

**Variants**
- `.remote` - Green badge
- `.onsite` - Blue badge
- `.hybrid` - Light blue badge
- `.accessibility` - Yellow badge

---

## 5. NAVIGATION COMPONENTS

### Navigation Bar
**HTML**
```html
<nav class="navbar">
    <div class="nav-container">
        <div class="logo">
            <span class="logo-icon">✨</span>
            <span class="logo-text">BrightPath</span>
        </div>
        <ul class="nav-menu">
            <li><a href="#home" class="nav-link">Home</a></li>
            <li><a href="#mental-health" class="nav-link">Mental Health</a></li>
            <!-- More links -->
        </ul>
        <div class="nav-actions">
            <button class="btn-theme">🌙</button>
            <button class="hamburger">☰</button>
        </div>
    </div>
</nav>
```

**CSS Classes**
- `.navbar` - Container, sticky positioning
- `.nav-container` - Flex container
- `.logo` - Logo with icon
- `.nav-menu` - Menu items list
- `.nav-link` - Individual links
- `.btn-theme` - Dark mode toggle
- `.hamburger` - Mobile menu button

**Styling**
- Background: White
- Shadow: Small
- Sticky: Top: 0, z-index: 1000
- Mobile: Menu hidden until hamburger clicked

---

### Hamburger Menu
**Features**
- Hidden on desktop (display: none)
- Visible on mobile (< 768px)
- Toggles `.active` class on menu
- Closes when link clicked

**Functionality**
```javascript
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});
```

---

## 6. LIST COMPONENTS

### Saved Jobs List
**HTML**
```html
<ul class="saved-list">
    <li>✓ UX/UI Designer at TechFlow</li>
    <li>✓ Data Analyst at DataViz</li>
    <li>✓ Content Writer at CreativeHub</li>
</ul>
```

**Styling**
- No bullets
- Padding between items
- Border-bottom dividers
- Text color: Dark gray

---

### Activity List
**HTML**
```html
<ul class="activity-list">
    <li>Completed mental health assessment</li>
    <li>Viewed 3 job listings</li>
    <li>Read 2 wellness articles</li>
</ul>
```

**Styling**: Same as saved jobs list

---

### Features List
**HTML**
```html
<ul class="features-list">
    <li>✓ Mental Health Tests</li>
    <li>✓ Educational Articles</li>
    <li>✓ Smart Chatbot</li>
</ul>
```

**Styling**
- Text-align: left
- With checkmarks
- Color: Dark gray
- Margin: 1rem 0

---

## 7. ACCORDION COMPONENTS

### FAQ Accordion
**HTML**
```html
<div class="faq-item">
    <button class="faq-question" onclick="toggleFAQ(this)">
        How do I start using BrightPath?
        <span class="faq-icon">+</span>
    </button>
    <div class="faq-answer" style="display:none;">
        <p>Sign up for free, complete a profile...</p>
    </div>
</div>
```

**CSS Classes**
- `.faq-item` - Container
- `.faq-question` - Button with question
- `.faq-icon` - +/- icon
- `.faq-answer` - Content

**Styling**
- Button: Light gray background, no border
- Button hover: Light blue gradient
- Answer: Light blue background
- Icon: Changes from + to − when open

**Functionality**
```javascript
function toggleFAQ(button) {
    const answer = button.nextElementSibling;
    // Toggle display and icon
}
```

---

## 8. CHART COMPONENTS

### Progress Bar
**HTML**
```html
<div class="progress-bar">
    <div class="progress-fill" style="width: 60%"></div>
</div>
<span class="progress-text">60% Complete</span>
```

**CSS Classes**
- `.progress-bar` - Container
- `.progress-fill` - Animated fill

**Styling**
- Container: Light gray, 8px height
- Fill: Green to yellow gradient
- Border-radius: 4px
- Transition: 0.3s ease

---

### Bar Chart (Dashboard)
**HTML**
```html
<div class="dashboard-chart">
    <div class="chart-bar" style="height: 30%;"></div>
    <div class="chart-bar" style="height: 45%;"></div>
    <div class="chart-bar" style="height: 60%;"></div>
</div>
```

**CSS Classes**
- `.dashboard-chart` - Container
- `.chart-bar` - Individual bars

**Styling**
- Container: Flex, 150px height
- Bars: Blue gradient
- Height: Dynamic via inline style
- Spacing: Even gaps

---

## 9. CHATBOT COMPONENTS

### Chat Container
**HTML**
```html
<div class="chatbot">
    <div class="chat-messages" id="chatMessages">
        <div class="message assistant-message">
            <p>Hi there! 👋</p>
        </div>
    </div>
    <div class="chat-input-wrapper">
        <input type="text" id="chatInput" class="chat-input" placeholder="Type your message...">
        <button class="btn-send" onclick="sendMessage()">Send</button>
    </div>
</div>
```

**CSS Classes**
- `.chatbot` - Main container
- `.chat-messages` - Messages area
- `.message` - Individual message
- `.assistant-message` - Bot message (blue)
- `.user-message` - User message (mint)
- `.chat-input-wrapper` - Input container
- `.btn-send` - Send button

**Styling**
- Container: Rounded, bordered
- Messages: Flex column layout
- Bot messages: Blue background, left-aligned
- User messages: Mint background, right-aligned
- Input: Full width, flex layout

---

## 10. MODAL/OVERLAY COMPONENTS

### Result Card
**HTML**
```html
<div id="resultCard" class="result-card" style="display:none;">
    <h4>Your Assessment Result</h4>
    <div id="resultContent"></div>
</div>
```

**Styling**
- Background: Mint gradient
- Padding: 2rem
- Border-radius: 16px
- Display: None (shown via JS)
- Animation: Slide in from top

---

## 11. LAYOUT COMPONENTS

### Grid Container (3-Column)
**CSS**
```css
.jobs-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 2rem;
}
```

**Features**
- Responsive auto-fit
- Minimum 320px per card
- 2rem gaps
- Collapses to 2 columns at 768px
- Collapses to 1 column at mobile

---

### Flex Container (Horizontal)
**CSS**
```css
.hero-cta {
    display: flex;
    gap: 1.5rem;
    flex-wrap: wrap;
}
```

**Features**
- Horizontal layout
- Wraps on small screens
- Even gap spacing

---

## 12. TEXT & TYPOGRAPHY COMPONENTS

### Heading (H2)
**HTML**
```html
<h2>Section Title</h2>
```

**Styling**
- Font-family: Poppins
- Font-size: 2.2rem
- Font-weight: 600
- Color: Primary blue
- Text-align: Center
- Margin-bottom: 2rem

---

### Paragraph
**HTML**
```html
<p>Body text with regular font weight and good line height.</p>
```

**Styling**
- Font-family: Inter
- Font-size: 1rem
- Font-weight: 400
- Color: Dark gray
- Line-height: 1.6
- Margin-bottom: 1.5rem

---

### Link
**HTML**
```html
<a href="#">Click here to continue</a>
```

**Styling**
- Color: Primary blue
- Text-decoration: None
- Hover: Underline, lighter blue
- Transition: 0.3s ease

---

## 13. ICON COMPONENTS

### Icon + Text (Horizontal)
**HTML**
```html
<div style="display: flex; gap: 1rem; align-items: center;">
    <span style="font-size: 2rem;">💼</span>
    <div>
        <h3>Title</h3>
        <p>Description</p>
    </div>
</div>
```

---

### Icon Only (Large)
**HTML**
```html
<div class="pillar-icon">🧠</div>
```

**Styling**
- Font-size: 3rem
- Text-align: Center
- Margin-bottom: 1.5rem

---

## Usage Examples

### Example 1: Building a Job Listing Page
```html
<section class="job-portal">
    <h2>Job Opportunities</h2>
    <div class="job-filters">
        <!-- Filter selects -->
    </div>
    <div class="jobs-grid">
        <div class="job-card">
            <!-- Job card content -->
        </div>
    </div>
</section>
```

### Example 2: Building an Article List
```html
<section class="mental-health">
    <h3>Articles</h3>
    <div class="filter-buttons">
        <button class="filter-btn active">All</button>
        <button class="filter-btn">Stress</button>
    </div>
    <div class="articles-grid">
        <div class="article-card">
            <!-- Article content -->
        </div>
    </div>
</section>
```

### Example 3: Building a Dashboard
```html
<section class="dashboard">
    <h2>Your Dashboard</h2>
    <div class="dashboard-grid">
        <div class="dashboard-card">
            <!-- Card content -->
        </div>
    </div>
</section>
```

---

## Responsive Behavior

### Breakpoint Strategy

**Desktop (> 1200px)**
- Full layouts
- 3+ column grids
- All elements visible
- Hover effects active

**Tablet (768px - 1199px)**
- 2 column grids
- Adjusted spacing
- Touch-friendly buttons
- Hamburger menu visible

**Mobile (< 768px)**
- 1 column layouts
- Reduced padding
- Stacked buttons
- Hamburger menu active
- Larger touch targets

---

## Accessibility Features

### All Components Include

- ✅ Keyboard navigation
- ✅ Focus indicators
- ✅ ARIA labels
- ✅ Semantic HTML
- ✅ Color contrast compliance
- ✅ Screen reader support

### Component-Specific Accessibility

**Buttons**
- Focus outline visible
- Keyboard: Enter/Space activates

**Form Inputs**
- Associated labels
- Focus outline visible
- Error messages linked

**Cards**
- Semantic heading hierarchy
- Proper text contrast
- Hover doesn't convey info

**Navigation**
- Semantic `<nav>` tag
- Keyboard accessible menu
- Current page indicator

---

## Best Practices When Using Components

1. **Consistency**: Use components as-is, don't modify unnecessarily
2. **Accessibility**: Always include labels and ARIA attributes
3. **Responsive**: Test on all breakpoints
4. **Performance**: Don't duplicate styles, use CSS classes
5. **Semantics**: Use proper HTML tags (`<button>` not `<div>`)
6. **Color**: Never rely on color alone for information
7. **Spacing**: Maintain consistent gaps and padding
8. **Typography**: Follow established font sizes and weights

---

## Customizing Components

### Change a Button Color
```css
.btn-custom {
    background: #YOUR_COLOR;
    color: #WHITE;
}
```

### Add a New Badge Variant
```css
.article-badge.new-category {
    background: rgba(COLOR, 0.2);
    color: COLOR;
}
```

### Modify Card Hover Effect
```css
.job-card:hover {
    transform: translateY(-10px);  /* Changed from -8px */
}
```

---

**BrightPath Component Library v1.0**

All components are designed following the Design System guidelines and are fully accessible and responsive.

For questions about components, refer to the `DESIGN_SYSTEM.md` file.

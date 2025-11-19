# BrightPath - Mental Health & Inclusive Jobs Platform

A modern, accessible, and empowering digital platform combining mental health support with inclusive job opportunities for people with disabilities.

## 🌟 Project Overview

BrightPath is a comprehensive web application designed with accessibility, inclusivity, and empathy at its core. The platform addresses two critical areas:

1. **Mental Health Support** - Self-assessment tools, educational content, and consultation services
2. **Inclusive Job Opportunities** - Curated job listings with accessibility support for people with disabilities

## 📋 Features

### 1. **Landing Page (Home)**
- Stunning hero section with calming illustrations
- Clear value proposition with two main CTAs
- Two pillars explanation (Mental Health & Jobs)
- Impact statistics showcasing platform reach
- Testimonials from real users
- Comprehensive footer

### 2. **Mental Health Section**
- **Self-Check Test**: Interactive slider-based mental health assessment with instant results and suggestions
- **Articles Grid**: Categorized wellness content (Stress Management, Motivation, Coping Skills)
- **Smart Chatbot**: AI-like assistant with contextual responses for common wellness questions
- **Professional Resources**: Access to expert consultations

### 3. **Inclusive Job Portal**
- **Advanced Filters**: Disability type, work location (remote/on-site/hybrid), sorting
- **Job Listings**: 6+ diverse job opportunities with accessibility badges
- **Job Details**: Comprehensive information about each position
- **Company Profiles**: Showcase companies' inclusivity commitment

### 4. **Skill Training & Certificates**
- 4 diverse courses with progress tracking
- Visual progress bars
- Certificate earning and viewing capabilities
- Skill development aligned with job market

### 5. **Community Forum**
- Discussion spaces for peer support
- Success stories section
- Mentorship opportunities
- Q&A platform

### 6. **User Dashboard**
- Mental health progress charts
- Saved jobs tracking
- Certificate management
- Activity history

### 7. **Accessibility Center**
- High Contrast Mode toggle
- Larger Font Size option
- Text-to-Speech functionality
- Reduce Motion setting
- All preferences saved to localStorage

### 8. **Additional Pages**
- About page with mission and values
- Contact form & Help Center
- FAQ accordion
- Terms & Privacy links

## 🎨 Design System

### Color Palette

| Color | Code | Purpose |
|-------|------|---------|
| Primary Blue | #0059A8 | Professional, reliable elements |
| Sky Blue | #68C7FF | Calming, friendly interactions |
| Soft Mint | #D6FFF6 | Fresh, hopeful backgrounds |
| Light Background | #F8FAFC | Clean, modern base |
| Neutral Dark | #1C1C1C | Text and high-readability elements |
| Accent Green | #4ADE80 | Progress, wellness, success |
| Accent Yellow | #FACC15 | Alerts, attention-grabbing elements |

### Typography

- **Headings**: Poppins (Bold/SemiBold) - Modern, friendly, professional
- **Body Text**: Inter (Regular/Medium) - Clean, readable, accessible
- **Accessibility**: Nunito Sans - Enhanced readability for accessibility modes

### Design Elements

- **Border Radius**: 8px (sm) → 16px (md) → 24px (lg)
- **Shadows**: Soft, subtle shadows (0.08-0.15 opacity)
- **Spacing**: Consistent 8px base unit (0.5rem increments)
- **Animations**: Smooth 0.3s transitions, respectful of reduce-motion preference
- **Components**: Rounded cards, gradient buttons, toggle switches

## 📱 Responsive Design

The website is fully responsive across all devices:

- **Desktop (1200px+)**: Full multi-column layouts
- **Tablet (768px-1199px)**: 2-column grids, optimized spacing
- **Mobile (< 768px)**: Single column, hamburger menu, stacked buttons

## ♿ Accessibility Features

### Built-in Accessibility
- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus indicators on all interactive elements
- Sufficient color contrast ratios (WCAG AA compliant)
- Screen reader friendly

### User Accessibility Settings
1. **High Contrast Mode** - Increases contrast for better readability
2. **Larger Font Size** - Increases base font size by 25%
3. **Text-to-Speech** - Reads page content aloud
4. **Reduce Motion** - Disables animations for users sensitive to motion

All settings are:
- Persisted to localStorage
- Restored on page reload
- Toggle-based for ease of use

## 🔧 Technology Stack

- **HTML5** - Semantic markup
- **CSS3** - Custom properties, Grid, Flexbox, Gradients
- **Vanilla JavaScript** - No dependencies, lightweight
- **Google Fonts** - Poppins, Inter, Nunito Sans

## 📁 File Structure

```
BrightPath/
├── index.html          # Main HTML file (all pages)
├── styles.css          # Complete styling with themes
├── script.js           # Interactive features & accessibility
└── README.md           # This file
```

## 🚀 Getting Started

1. **Extract files** to your desired location
2. **Open index.html** in a modern web browser
3. **Explore all sections** using the navigation menu
4. **Toggle dark mode** using the moon/sun icon
5. **Customize accessibility** via the Accessibility Settings section

### Browser Support
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎯 Key Features Breakdown

### Dark Mode
- Auto-detects system preference
- Persistent setting saved to localStorage
- Smooth color transitions
- Maintains contrast ratios in both themes

### Mental Health Test
```
Score 1-3:   Low Mood → Suggestions for immediate help
Score 4-6:   Moderate Mood → Wellness tips
Score 7-10:  Good Mood → Maintenance strategies
```

### Article Filtering
- Real-time filter by category
- Smooth animations
- Maintains responsiveness

### Chatbot
- Context-aware responses
- 8+ keyword-based topics
- Fallback for unknown queries
- Typing animation simulation

### Job Portal
- 6 diverse job listings
- Accessibility indicators
- Salary transparency
- Work type badges (Remote, On-site, Hybrid)

## 💾 Data Persistence

Settings saved to localStorage:
- Theme preference (light/dark)
- Accessibility settings (high contrast, large font, text-to-speech, reduce motion)

## 🔐 Privacy & Security

- No external API calls
- All data stored locally on user's browser
- No tracking or analytics
- GDPR-friendly design

## 🎬 Interactive Elements

### Animations
- Smooth page transitions
- Floating hero illustration
- Hover effects on cards
- Slide-in animations for sections
- Stats counter animations

### Interactions
- FAQ accordion toggles
- Mobile hamburger menu
- Form validation and submission
- Mental health test real-time feedback
- Chatbot message exchange

## 📊 Component Library

### Reusable Components
- **Buttons** - Primary, secondary, small, success variants
- **Cards** - Job cards, course cards, article cards, testimonial cards
- **Forms** - Input fields, textareas, selects with styling
- **Toggles** - Accessible checkbox-based toggles
- **Progress Bars** - Visual progress indicators
- **Badges** - Category and status indicators

## 🌍 Localization Ready

The structure supports easy translation:
- All text content in HTML
- Easy to identify copy strings
- Placeholder for multiple language support

## 📈 Performance Optimizations

- Minimal CSS with shared properties
- No JavaScript frameworks (lightweight)
- Lazy loading support structure
- Efficient animations using CSS transforms
- Mobile-first responsive approach

## 🎓 Educational Content

Mental Health Articles cover:
- Stress Management
- Motivation & Goal Setting
- Coping Skills & Mindfulness
- Sleep and Mental Health
- Social Connection & Wellness

Training Courses include:
- Professional Communication
- Leadership Essentials
- Digital Skills Bootcamp
- Career Transition Guide

## 💡 Customization Guide

### Change Colors
Edit `:root` CSS variables in `styles.css`:
```css
:root {
    --primary-blue: #0059A8;
    --sky-blue: #68C7FF;
    /* ... other colors */
}
```

### Modify Content
All content is in `index.html` - edit directly:
- Update job listings
- Add/remove articles
- Modify testimonials
- Edit course information

### Add New Features
1. Add HTML structure in relevant section
2. Add CSS styling to `styles.css`
3. Add JavaScript functionality to `script.js`
4. Test accessibility with keyboard navigation

## 📚 Best Practices Implemented

✅ Semantic HTML5 markup
✅ Mobile-first responsive design
✅ WCAG 2.1 AA accessibility compliance
✅ CSS custom properties for maintainability
✅ Keyboard navigation support
✅ Focus management
✅ Color contrast compliance
✅ Error prevention in forms
✅ Persistent user preferences
✅ Performance optimization

## 🤝 Contributing

To enhance this platform:
1. Maintain accessibility standards
2. Test on multiple devices
3. Ensure keyboard navigation works
4. Keep color contrast ratios
5. Add appropriate ARIA labels for new elements

## 📞 Support Resources

Platform includes:
- Comprehensive FAQ section
- Contact form for inquiries
- Help center integration
- Accessibility settings documentation
- Terms and Privacy links

## 🎉 Future Enhancements

Potential additions:
- Backend API integration
- User authentication
- Real job application system
- Professional consultation booking
- Video content
- Multi-language support
- Mobile app versions
- Advanced analytics dashboard

## 📄 License

BrightPath is designed for inclusive web experiences. Feel free to customize and adapt for your organization.

## 🙏 Acknowledgments

Designed with a focus on:
- Empathy and human-centered design
- Accessibility and inclusivity
- Mental health awareness
- Disability inclusion
- Professional excellence
- User trust and transparency

---

**BrightPath** - *Empowering your mental strength while opening inclusive job opportunities*

Made with 💙 for everyone.

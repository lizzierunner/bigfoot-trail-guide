# 🤖 VS Code Copilot Recreation Prompt

Copy and paste this prompt to VS Code Copilot to recreate the entire Bigfoot Trail Guide website:

---

## 🦶 Project: Bigfoot Trail Guide Website

Create a complete, production-ready Bigfoot Trail Guide website that transforms outdoor adventure enthusiasts into cryptid researchers. This should be a fully functional React + TypeScript + Tailwind CSS v4 application with a dark, mysterious forest theme.

### 🎯 Core Concept
Build a comprehensive trail guide website for popular Bigfoot sighting locations, featuring detailed trail information, safety guidelines, recent encounter reports, and educational content about wilderness exploration and cryptid research.

### 🛠️ Technical Stack
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS v4 with custom design system
- **Build Tool**: Vite
- **Components**: Shadcn/ui component library
- **Icons**: Lucide React
- **Images**: Unsplash integration for forest/wilderness imagery

### 📁 Required File Structure
```
bigfoot-trail-guide/
├── package.json (Vite + React + TypeScript + Tailwind v4)
├── vite.config.ts (with @tailwindcss/vite plugin)
├── tsconfig.json
├── index.html (entry point)
└── src/
    ├── App.tsx (main component with wireframe toggle)
    ├── main.tsx (React entry point)
    ├── styles/
    │   └── globals.css (Tailwind v4 + custom design system)
    └── components/
        ├── Header.tsx (navigation with hero branding)
        ├── HeroSection.tsx (dramatic forest hero with CTA)
        ├── TrailsSection.tsx (4 trail cards: WA, OR, NC, TN)
        ├── SafetySection.tsx (wilderness safety guidelines)
        ├── SightingsSection.tsx (recent encounter reports)
        ├── VideosSection.tsx (YouTube-style video gallery)
        ├── CommunitySection.tsx (community features)
        ├── Footer.tsx (links and contact info)
        ├── Wireframe.tsx (wireframe version of site)
        └── ui/ (complete shadcn/ui components)
```

### 🎨 Design System Requirements

**Theme**: Dark, mysterious forest atmosphere with professional outdoor adventure branding

**Color Palette**:
- Primary: Deep forest black (#030213)
- Background: Clean white with dark mode support
- Accent: Forest greens and earth tones
- Alert colors: Orange for safety warnings
- Text: High contrast for accessibility

**Typography**: Clean, readable fonts with proper hierarchy (h1-h4, body text)

**Components**: Use shadcn/ui for all UI components (cards, buttons, badges, alerts, etc.)

### 🧩 Component Specifications

#### App.tsx (Main Component)
- **State**: `showWireframe` boolean toggle
- **Layout**: Fixed wireframe toggle button (top-right)
- **Conditional Rendering**: Switch between live site and wireframe view
- **Structure**: Header → Main (all sections) → Footer

#### Header.tsx
- **Navigation**: Smooth scroll links to all sections
- **Branding**: "Bigfoot Trail Guide" with cryptid-themed styling
- **Mobile**: Responsive hamburger menu
- **Styling**: Semi-transparent overlay with forest background

#### HeroSection.tsx
- **Hero Image**: Dramatic forest background (Unsplash)
- **Content**: 
  - Large title: "Discover the Legendary Trails"
  - Subtitle: Adventure into Sasquatch territory
  - CTA button: "Explore Trails"
- **Styling**: Full viewport height, centered content

#### TrailsSection.tsx
- **4 Trail Cards** with detailed information:
  1. **Olympic Peninsula, WA** - Difficulty: Expert, Duration: 3-5 days, Sightings: 47
  2. **Mount Hood Region, OR** - Difficulty: Intermediate, Duration: 2-3 days, Sightings: 32  
  3. **Great Smoky Mountains, NC** - Difficulty: Beginner, Duration: 1-2 days, Sightings: 28
  4. **Cherokee National Forest, TN** - Difficulty: Intermediate, Duration: 2-4 days, Sightings: 19
- **Card Features**: Trail images, difficulty badges, statistics, descriptions
- **Layout**: Responsive grid (2 columns on desktop, 1 on mobile)

#### SafetySection.tsx
- **Safety Tips Grid**: Communication, first aid, navigation, lighting
- **Warning Alert**: Orange-themed safety notice with icon
- **Wildlife Protocol**: Detailed encounter guidelines
- **Icons**: Lucide icons for each safety category

#### SightingsSection.tsx
- **Recent Reports**: 4-6 documented sighting cards
- **Card Data**: Date, location, type (Visual/Audio/Evidence), credibility rating, witness count
- **Features**: Hover effects, credibility badges, detailed descriptions
- **Contact**: Email for reporting new sightings

#### VideosSection.tsx
- **Dark Theme**: Black background section
- **Video Grid**: 6 YouTube-style video cards
- **Card Features**: Thumbnails, duration, view counts, descriptions
- **Functionality**: Click to open YouTube (placeholder videos)
- **Hover Effects**: Play button overlay on hover

#### CommunitySection.tsx
- **Community Features**: Forums, events, research groups
- **Call-to-Action**: Join the community, share experiences
- **Interactive Elements**: Member stats, upcoming events

#### Footer.tsx
- **Links**: Navigation, legal, contact information
- **Branding**: Consistent with header theme
- **Contact**: Email and social media placeholders

#### Wireframe.tsx
- **Purpose**: Shows website structure in wireframe format
- **Sections**: All main sections as wireframe boxes
- **Toggle**: Button to return to live site
- **Styling**: Minimal black/white wireframe aesthetic

### 🎪 Key Features to Implement

1. **Wireframe Toggle**: Fixed button switches between live site and wireframe
2. **Smooth Scrolling**: Navigation links scroll to sections
3. **Responsive Design**: Mobile-first, works on all devices
4. **Dark Mode Support**: Built into Tailwind v4 design system
5. **Interactive Elements**: Hover effects, clickable videos, badges
6. **Accessibility**: Proper ARIA labels, keyboard navigation
7. **Performance**: Optimized images, lazy loading where appropriate

### 🌲 Content Guidelines

**Trail Descriptions**: Realistic hiking information with cryptid context
**Safety Content**: Genuine wilderness safety advice
**Sighting Reports**: Fictional but believable encounter stories
**Professional Tone**: Balance adventure excitement with safety responsibility
**Images**: Use Unsplash for forest, mountain, and wilderness photos

### 📱 Responsive Behavior
- **Desktop**: Full grid layouts, hover effects, optimal spacing
- **Tablet**: Adjusted grid columns, touch-friendly interactions  
- **Mobile**: Single column layouts, hamburger menu, thumb-friendly buttons

### 🔧 Technical Requirements

1. **Tailwind v4**: Use new `@theme` syntax and design tokens
2. **TypeScript**: Full type safety, proper interfaces
3. **Modern React**: Hooks, functional components, proper state management  
4. **Performance**: Fast loading, optimized bundle size
5. **SEO Ready**: Proper meta tags, semantic HTML
6. **Accessibility**: WCAG compliant, screen reader friendly

### 🎭 Personality & Voice
- **Professional** but adventurous outdoor guide
- **Mysterious** cryptid research community
- **Safety-focused** wilderness education
- **Inclusive** welcoming to all experience levels
- **Balanced** between skepticism and open-mindedness

---

**Generate the complete file structure and all component code to create this fully functional Bigfoot Trail Guide website. Include all necessary configuration files, dependency management, and ensure the wireframe toggle feature works perfectly.**
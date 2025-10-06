# 🦶 Bigfoot Trail Guide

A comprehensive outdoor adventure website dedicated to Bigfoot trail exploration, featuring detailed trail information, safety guidelines, and a community of cryptid researchers.

![Bigfoot Trail Guide](https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=400&fit=crop&q=80)

## 🌲 Features

- **Trail Locations**: Detailed information about 4 major Bigfoot activity areas (Washington, Oregon, North Carolina, Tennessee)
- **Safety Guidelines**: Comprehensive wilderness safety protocols and equipment recommendations
- **Recent Sightings**: Timeline of documented encounters with verification status
- **Video Gallery**: Curated collection of Bigfoot-related YouTube content
- **Community Hub**: Connect with fellow researchers and adventurers
- **Interactive Wireframe**: Toggle between wireframe and live site views

## 🏗️ Tech Stack

- **React 18** with TypeScript
- **Tailwind CSS v4** for styling
- **Vite** for build tooling
- **Shadcn/ui** component library
- **Lucide React** for icons
- **Recharts** for data visualization

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone or create the project**
   ```bash
   mkdir bigfoot-trail-guide
   cd bigfoot-trail-guide
   ```

2. **Copy the project files**
   - Copy all files from the Figma Make project
   - Ensure the file structure matches the layout below

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   - Navigate to `http://localhost:5173`

## 📁 Project Structure

```
bigfoot-trail-guide/
├── public/                          # Static assets
├── src/
│   ├── components/                  # React components
│   │   ├── ui/                     # Shadcn/ui components
│   │   ├── figma/                  # Figma-specific components
│   │   ├── Header.tsx              # Site navigation
│   │   ├── HeroSection.tsx         # Landing hero
│   │   ├── TrailsSection.tsx       # Trail locations
│   │   ├── SafetySection.tsx       # Safety guidelines
│   │   ├── SightingsSection.tsx    # Recent encounters
│   │   ├── VideosSection.tsx       # YouTube gallery
│   │   ├── CommunitySection.tsx    # Community hub
│   │   ├── Footer.tsx              # Site footer
│   │   ├── Wireframe.tsx           # Visual wireframe
│   │   └── WireframePage.tsx       # Alternative layout
│   ├── styles/
│   │   └── globals.css             # Tailwind & custom styles
│   ├── App.tsx                     # Main app component
│   └── main.tsx                    # React entry point
├── index.html                      # HTML template
├── package.json                    # Dependencies
├── vite.config.ts                  # Vite configuration
├── tsconfig.json                   # TypeScript config
└── README.md                       # This file
```

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Key Components

1. **App.tsx** - Main component with wireframe toggle
2. **Header.tsx** - Sticky navigation with smooth scrolling
3. **HeroSection.tsx** - Hero area with forest imagery
4. **TrailsSection.tsx** - 4 trail location cards with stats
5. **SafetySection.tsx** - Wilderness safety protocols
6. **SightingsSection.tsx** - Timeline of recent encounters
7. **VideosSection.tsx** - YouTube video gallery (6 videos)
8. **CommunitySection.tsx** - Community features with jogging Bigfoot
9. **Footer.tsx** - Site footer with branding

### Wireframe System

Toggle between views using the button in the top-right:
- **Live Site** - Full interactive website
- **Wireframe** - Visual component structure map

## 🎨 Design System

### Colors
- **Primary**: Dark forest greens and browns
- **Accent**: Orange for alerts, blue for info
- **Background**: Dark theme with forest imagery

### Typography
- **Headers**: Medium weight, proper hierarchy
- **Body**: Regular weight, 1.5 line height
- **Buttons**: Medium weight for emphasis

### Components
- **Cards**: Hover effects with shadows
- **Buttons**: Consistent styling with variants
- **Navigation**: Smooth scroll with active states

## 🌐 Content Areas

### Trail Locations
- **Washington**: Olympic Peninsula (Expert, 23 sightings)
- **Oregon**: Cascade Range (Advanced, 15 sightings) 
- **North Carolina**: Smoky Mountains (Moderate, 8 sightings)
- **Tennessee**: National Park (Easy, 5 sightings)

### Safety Features
- Emergency protocols checklist
- Equipment recommendations
- Group travel guidelines
- Weather preparation tips

### Community
- 2,400+ active members
- 150+ trail reports
- Photo sharing capabilities
- Achievement system

## 🔧 Customization

### Adding New Trails
1. Edit `TrailsSection.tsx`
2. Add new trail data to array
3. Include difficulty, duration, and sighting stats

### Modifying Styles
1. Update `globals.css` for theme changes
2. Use Tailwind classes for component styling
3. Maintain responsive design patterns

### Adding Components
1. Create in `/src/components/`
2. Import into `App.tsx`
3. Add to navigation if needed

## 📱 Responsive Design

- **Mobile**: Single column, stacked navigation
- **Tablet**: 2-column grids
- **Desktop**: Full multi-column layouts

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy Options
- **Vercel**: Connect GitHub repo for auto-deploy
- **Netlify**: Drag and drop `dist` folder
- **GitHub Pages**: Use GitHub Actions workflow

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **Unsplash** for wilderness photography
- **YouTube** for educational Bigfoot content
- **Shadcn/ui** for component system
- **Tailwind CSS** for styling framework
- **Figma Make** for rapid prototyping

---

**Ready to explore the unknown?** 🌲👣

For questions or support, please open an issue or reach out to the development team.
# 🚀 VS Code Migration Instructions - Bigfoot Trail Guide

## Current Issue
Your project has files in both root and `/src/` directories. VS Code with Vite requires everything to be in the `/src/` structure for proper development.

## 📋 Step-by-Step Migration Instructions

### Step 1: Complete the `/src/components/` Migration

Copy these **missing components** from `/components/` to `/src/components/`:

```bash
# Copy these 4 files:
/components/CommunitySection.tsx → /src/components/CommunitySection.tsx
/components/Footer.tsx → /src/components/Footer.tsx
/components/Wireframe.tsx → /src/components/Wireframe.tsx
/components/WireframePage.tsx → /src/components/WireframePage.tsx
```

### Step 2: Copy Component Folders

Copy these **entire folders**:

```bash
# Copy the entire UI components folder:
/components/ui/ → /src/components/ui/

# Copy the figma components folder:
/components/figma/ → /src/components/figma/
```

### Step 3: Update the Main App Component

**Replace** the content of `/src/App.tsx` with the content from your root `/App.tsx`:

```tsx
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { TrailsSection } from "./components/TrailsSection";
import { SafetySection } from "./components/SafetySection";
import { SightingsSection } from "./components/SightingsSection";
import { VideosSection } from "./components/VideosSection";
import { CommunitySection } from "./components/CommunitySection";
import { Footer } from "./components/Footer";
import { Button } from "./components/ui/button";
import { Wireframe } from "./components/Wireframe";
import { useState } from "react";

export default function App() {
  const [showWireframe, setShowWireframe] = useState(false);

  if (showWireframe) {
    return (
      <div>
        <div className="fixed top-4 right-4 z-50">
          <Button onClick={() => setShowWireframe(false)} variant="outline">
            Show Live Site
          </Button>
        </div>
        <Wireframe />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="fixed top-4 right-4 z-50">
        <Button onClick={() => setShowWireframe(true)} variant="outline">
          Show Wireframe
        </Button>
      </div>
      <Header />
      <main>
        <HeroSection />
        <TrailsSection />
        <SafetySection />
        <SightingsSection />
        <VideosSection />
        <CommunitySection />
      </main>
      <Footer />
    </div>
  );
}
```

### Step 4: Clean Up Duplicate Files

**Delete these root-level files/folders** (keep only the `/src/` versions):

```bash
# Delete these files from root:
/App.tsx (keep /src/App.tsx)
/styles/ folder (keep /src/styles/)
/components/ folder (keep /src/components/)

# Keep these cleanup files for reference:
/COMPLETE-VS-CODE-SETUP.md
/Quick-Copy-Guide.md
/README.md
/VS-Code-Setup-Guide.md
```

### Step 5: Install Dependencies & Run

```bash
# Install all dependencies
npm install

# Start development server
npm run dev
```

## 📁 Final Project Structure

After migration, your structure should be:

```
bigfoot-trail-guide/
├── package.json
├── vite.config.ts
├── tsconfig.json
├── index.html
├── README.md
├── guidelines/
│   └── Guidelines.md
└── src/
    ├── App.tsx ← Main component
    ├── main.tsx ← Entry point
    ├── styles/
    │   └── globals.css
    └── components/
        ├── Header.tsx
        ├── HeroSection.tsx
        ├── TrailsSection.tsx
        ├── SafetySection.tsx
        ├── SightingsSection.tsx
        ├── VideosSection.tsx
        ├── CommunitySection.tsx
        ├── Footer.tsx
        ├── Wireframe.tsx
        ├── WireframePage.tsx
        ├── figma/
        │   └── ImageWithFallback.tsx
        └── ui/
            ├── button.tsx
            ├── card.tsx
            ├── badge.tsx
            ├── alert.tsx
            └── [all other UI components...]
```

## ⚙️ VS Code Configuration

### 1. Create `.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "tailwindCSS.experimental.classRegex": [
    ["cva\\(([^)]*)\\)", "[\"'`]([^\"'`]*).*?[\"'`]"],
    ["cx\\(([^)]*)\\)", "(?:'|\"|`)([^']*)(?:'|\"|`)"]
  ],
  "files.associations": {
    "*.css": "tailwindcss"
  },
  "typescript.preferences.includePackageJsonAutoImports": "auto"
}
```

### 2. Install VS Code Extensions:

1. **ES7+ React/Redux/React-Native snippets** (`dsznajder.es7-react-js-snippets`)
2. **Tailwind CSS IntelliSense** (`bradlc.vscode-tailwindcss`)
3. **TypeScript Importer** (`pmneo.tsimporter`)
4. **Auto Rename Tag** (`formulahendry.auto-rename-tag`)
5. **Prettier - Code formatter** (`esbenp.prettier-vscode`)
6. **ESLint** (`dbaeumer.vscode-eslint`)

## 🔍 Key Configuration Files (Already Set Up)

### `package.json` Dependencies:
```json
{
  "name": "bigfoot-trail-guide",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0",
    "preview": "vite preview"
  }
}
```

### `vite.config.ts`:
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
})
```

### `src/main.tsx` (Entry Point):
```tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './styles/globals.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

## 🎯 Expected Results

After completing these steps:

✅ **Development server** runs at `http://localhost:5173`  
✅ **Complete Bigfoot Trail Guide** with all sections  
✅ **Wireframe toggle** button working  
✅ **Hot reload** for instant updates  
✅ **TypeScript IntelliSense** working  
✅ **Tailwind CSS** fully functional  
✅ **All images and components** loading properly  

## 🐛 Troubleshooting

**Import Errors:**
- Ensure all components are in `/src/components/`
- Check that UI components are in `/src/components/ui/`
- Verify imports use `./` for relative paths

**Build Errors:**
- Run `npm run build` to see specific issues
- Delete `node_modules` and run `npm install` again
- Make sure no root-level duplicates remain

**Tailwind Not Working:**
- Verify `/src/styles/globals.css` is imported in `/src/main.tsx`
- Check `@tailwindcss/vite` plugin in `vite.config.ts`

## 🧪 Quick Test Checklist

1. ✅ `npm run dev` starts without errors
2. ✅ Site loads at `localhost:5173`
3. ✅ "Show Wireframe" toggle works
4. ✅ All sections (Hero, Trails, Safety, etc.) display
5. ✅ Images load correctly
6. ✅ Video gallery is interactive
7. ✅ Responsive design works

## 🎉 Success!

Once complete, you'll have a fully functional VS Code development environment for your Bigfoot Trail Guide with:

- 🚀 **Fast development** with Vite hot reload
- 🎨 **Tailwind CSS v4** with IntelliSense
- 📱 **Responsive design** for all devices
- 🧩 **Component-based architecture**
- 🔧 **TypeScript** for better development experience
- 🦶 **Complete Bigfoot adventure site** ready to share!

**Ready to explore the wilderness of web development! 🌲🦶**
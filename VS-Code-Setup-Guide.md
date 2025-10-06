# 🚀 VS Code Setup Guide - Bigfoot Trail Guide

This guide will help you set up the Bigfoot Trail Guide project in VS Code and get it running locally.

## 📋 Prerequisites

Before you start, make sure you have:

- **Node.js 18+** - [Download here](https://nodejs.org/)
- **VS Code** - [Download here](https://code.visualstudio.com/)
- **Git** (optional) - [Download here](https://git-scm.com/)

## 🏗️ Project Setup

### Step 1: Create Project Directory

```bash
mkdir bigfoot-trail-guide
cd bigfoot-trail-guide
```

### Step 2: Initialize the Project

```bash
npm init -y
```

### Step 3: Copy Project Files

You'll need to recreate the following file structure in VS Code:

```
bigfoot-trail-guide/
├── public/
│   └── favicon.ico (optional)
├── src/
│   ├── components/
│   │   ├── ui/ (copy all shadcn components)
│   │   ├── figma/
│   │   │   └── ImageWithFallback.tsx
│   │   ├── Header.tsx
│   │   ├── HeroSection.tsx
│   │   ├── TrailsSection.tsx
│   │   ├── SafetySection.tsx
│   │   ├── SightingsSection.tsx
│   │   ├── VideosSection.tsx
│   │   ├── CommunitySection.tsx
│   │   ├── Footer.tsx
│   │   ├── Wireframe.tsx
│   │   └── WireframePage.tsx
│   ├── styles/
│   │   └── globals.css
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tsconfig.node.json
└── README.md
```

### Step 4: Copy File Contents

**Important**: Copy the exact content from each file in the Figma Make project:

1. **Configuration Files** (already provided above):
   - `package.json`
   - `vite.config.ts` 
   - `tsconfig.json`
   - `tsconfig.node.json`
   - `index.html`

2. **Source Files** (copy from Figma Make):
   - `src/main.tsx`
   - `src/App.tsx`
   - `src/styles/globals.css`
   - All files in `src/components/`

3. **Move Files to src Directory**:
   - Move `App.tsx` to `src/App.tsx`
   - Move `styles/globals.css` to `src/styles/globals.css`
   - Move entire `components/` folder to `src/components/`

### Step 5: Install Dependencies

```bash
npm install
```

This will install all the required packages including:
- React & TypeScript
- Tailwind CSS v4
- Shadcn/ui components
- Lucide React icons
- All Radix UI primitives

### Step 6: Start Development Server

```bash
npm run dev
```

The site should now be available at `http://localhost:5173`

## 🔧 VS Code Recommended Extensions

Install these extensions for the best development experience:

### Essential Extensions

1. **ES7+ React/Redux/React-Native snippets**
   - `dsznajder.es7-react-js-snippets`

2. **Tailwind CSS IntelliSense**
   - `bradlc.vscode-tailwindcss`

3. **TypeScript Importer**
   - `pmneo.tsimporter`

4. **Auto Rename Tag**
   - `formulahendry.auto-rename-tag`

5. **Bracket Pair Colorizer**
   - `coenraads.bracket-pair-colorizer`

### Helpful Extensions

6. **Thunder Client** (for API testing)
   - `rangav.vscode-thunder-client`

7. **GitLens** (Git enhancement)
   - `eamodio.gitlens`

8. **Prettier** (code formatting)
   - `esbenp.prettier-vscode`

9. **ESLint** (code linting)
   - `dbaeumer.vscode-eslint`

## ⚙️ VS Code Settings

Create a `.vscode/settings.json` file in your project root:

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
  "editor.quickSuggestions": {
    "strings": true
  }
}
```

## 🐛 Troubleshooting

### Common Issues

**1. Module Not Found Errors**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**2. Tailwind CSS Not Working**
- Ensure `globals.css` is imported in `main.tsx`
- Check that `@tailwindcss/vite` plugin is in `vite.config.ts`

**3. TypeScript Errors**
- Run `npm run build` to check for type errors
- Ensure all imports use correct paths

**4. Component Import Issues**
- Check that component paths start with `./` for relative imports
- Verify file extensions (.tsx for React components)

### Port Already in Use

If port 5173 is busy:
```bash
npm run dev -- --port 3000
```

### Build Issues

```bash
# Type check
npm run build

# Preview production build
npm run preview
```

## 📁 File Organization Tips

### Component Structure
```tsx
// Good import organization
import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { MapPin, Camera } from 'lucide-react';

export function ComponentName() {
  return (
    // Component JSX
  );
}
```

### CSS Organization
- Use Tailwind classes for styling
- Custom CSS should go in `globals.css`
- Follow the existing color system

### Image Handling
- Use Unsplash URLs for external images
- For local images, put them in `public/` folder
- Import using `/image-name.jpg` format

## 🚀 Next Steps

Once you have the project running:

1. **Customize Content**
   - Update trail information
   - Add your own images
   - Modify safety guidelines

2. **Add Features**
   - User authentication
   - Database integration
   - Real-time trail conditions

3. **Deploy**
   - Build for production: `npm run build`
   - Deploy to Vercel, Netlify, or GitHub Pages

## 📞 Support

If you run into issues:

1. Check the console for error messages
2. Verify all file paths are correct
3. Ensure Node.js version is 18+
4. Try clearing `node_modules` and reinstalling

## 🎉 Success!

If everything is working, you should see:
- ✅ Development server running at `localhost:5173`
- ✅ Bigfoot Trail Guide homepage loading
- ✅ Wireframe toggle working
- ✅ All sections rendering properly
- ✅ Responsive design on different screen sizes

**Happy coding!** 🦶🌲
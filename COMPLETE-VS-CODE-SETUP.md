# 🚀 Complete VS Code Setup - Bigfoot Trail Guide

## Current Status ✅

Your project already has these files set up correctly:
- ✅ `package.json` - All dependencies configured
- ✅ `vite.config.ts` - Build configuration
- ✅ `tsconfig.json` - TypeScript setup
- ✅ `index.html` - Entry point
- ✅ `/src/App.tsx` - Main component
- ✅ `/src/main.tsx` - React entry
- ✅ `/src/styles/globals.css` - Tailwind CSS

## 🔧 What You Need to Do

### Step 1: Copy Component Files

**Copy these individual files** from `/components/` to `/src/components/`:

```bash
# Main components (copy these 4 files)
CommunitySection.tsx → /src/components/CommunitySection.tsx
Footer.tsx → /src/components/Footer.tsx  
Wireframe.tsx → /src/components/Wireframe.tsx
WireframePage.tsx → /src/components/WireframePage.tsx
```

### Step 2: Copy Component Folders

**Copy these entire folders:**

```bash
# Copy the entire UI folder
/components/ui/ → /src/components/ui/

# Copy the entire figma folder  
/components/figma/ → /src/components/figma/
```

### Step 3: Clean Up Duplicate Files

**Delete these files/folders from the root** (they're now in `/src/`):

```bash
# Delete these root-level duplicates
/App.tsx (keep /src/App.tsx)
/styles/ folder (keep /src/styles/)
/components/ folder (keep /src/components/)
```

### Step 4: Install & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

## 📁 Final Project Structure

After completing the steps above, your structure should look like:

```
bigfoot-trail-guide/
├── package.json
├── vite.config.ts
├── tsconfig.json
├── index.html
├── README.md
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── styles/
    │   └── globals.css
    └── components/
        ├── Header.tsx ✅
        ├── HeroSection.tsx ✅
        ├── TrailsSection.tsx ✅
        ├── SafetySection.tsx ✅
        ├── SightingsSection.tsx ✅
        ├── VideosSection.tsx ✅
        ├── CommunitySection.tsx (copy this)
        ├── Footer.tsx (copy this)
        ├── Wireframe.tsx (copy this)
        ├── WireframePage.tsx (copy this)
        ├── figma/ (copy entire folder)
        │   └── ImageWithFallback.tsx
        └── ui/ (copy entire folder)
            ├── button.tsx
            ├── card.tsx
            ├── badge.tsx
            ├── alert.tsx
            └── [... all other UI components]
```

## 🎯 VS Code Extensions to Install

Once your project is running, install these extensions for the best experience:

1. **ES7+ React/Redux/React-Native snippets** (`dsznajder.es7-react-js-snippets`)
2. **Tailwind CSS IntelliSense** (`bradlc.vscode-tailwindcss`)
3. **TypeScript Importer** (`pmneo.tsimporter`)
4. **Auto Rename Tag** (`formulahendry.auto-rename-tag`)
5. **Prettier - Code formatter** (`esbenp.prettier-vscode`)
6. **ESLint** (`dbaeumer.vscode-eslint`)

## 🔧 VS Code Settings

Create `.vscode/settings.json` in your project root:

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
  }
}
```

## 🎉 Expected Result

After completing these steps, you should have:

✅ **Development server** running at `http://localhost:5173`  
✅ **Complete Bigfoot Trail Guide** with all sections working  
✅ **Wireframe toggle** functioning properly  
✅ **Hot reload** for instant updates  
✅ **TypeScript IntelliSense** for better coding  
✅ **Tailwind CSS** working perfectly  

## 🐛 Troubleshooting

**If you get import errors:**
- Make sure all component files are in `/src/components/`
- Check that imports use `./` for relative paths
- Verify the UI components are in `/src/components/ui/`

**If Tailwind isn't working:**
- Ensure `/src/styles/globals.css` is imported in `/src/main.tsx`
- Check that `@tailwindcss/vite` is in your `vite.config.ts`

**If the build fails:**
- Run `npm run build` to see specific errors
- Make sure all files are copied correctly
- Delete `node_modules` and run `npm install` again

## 📞 Quick Test

Once everything is set up, test these features:

1. ✅ Site loads at `localhost:5173`
2. ✅ "Show Wireframe" button works
3. ✅ All sections scroll properly
4. ✅ Images load correctly
5. ✅ Video gallery is clickable
6. ✅ Responsive design works on mobile

**You're all set for VS Code development! 🦶🌲**
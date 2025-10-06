# 🚀 FINAL VS Code Setup - Complete Migration Guide

## ✅ Current Status

I've already copied these components to `/src/components/`:
- ✅ `CommunitySection.tsx` 
- ✅ `Footer.tsx`
- ✅ `Wireframe.tsx`
- ✅ `SafetySection.tsx`
- ✅ `SightingsSection.tsx` 
- ✅ `VideosSection.tsx`
- ✅ `TrailsSection.tsx`
- ✅ `HeroSection.tsx`
- ✅ `Header.tsx`

## 🔧 FINAL STEPS TO COMPLETE

### Step 1: Copy Remaining UI Components

**Copy these files** from `/components/ui/` to `/src/components/ui/`:

```bash
# Essential UI components needed (copy these files):
card.tsx → /src/components/ui/card.tsx
badge.tsx → /src/components/ui/badge.tsx  
alert.tsx → /src/components/ui/alert.tsx
separator.tsx → /src/components/ui/separator.tsx
utils.ts → /src/components/ui/utils.ts

# Copy all other UI files:
accordion.tsx → /src/components/ui/accordion.tsx
alert-dialog.tsx → /src/components/ui/alert-dialog.tsx
aspect-ratio.tsx → /src/components/ui/aspect-ratio.tsx
avatar.tsx → /src/components/ui/avatar.tsx
breadcrumb.tsx → /src/components/ui/breadcrumb.tsx
calendar.tsx → /src/components/ui/calendar.tsx
carousel.tsx → /src/components/ui/carousel.tsx
chart.tsx → /src/components/ui/chart.tsx
checkbox.tsx → /src/components/ui/checkbox.tsx
collapsible.tsx → /src/components/ui/collapsible.tsx
command.tsx → /src/components/ui/command.tsx
context-menu.tsx → /src/components/ui/context-menu.tsx
dialog.tsx → /src/components/ui/dialog.tsx
drawer.tsx → /src/components/ui/drawer.tsx
dropdown-menu.tsx → /src/components/ui/dropdown-menu.tsx
form.tsx → /src/components/ui/form.tsx
hover-card.tsx → /src/components/ui/hover-card.tsx
input-otp.tsx → /src/components/ui/input-otp.tsx
input.tsx → /src/components/ui/input.tsx
label.tsx → /src/components/ui/label.tsx
menubar.tsx → /src/components/ui/menubar.tsx
navigation-menu.tsx → /src/components/ui/navigation-menu.tsx
pagination.tsx → /src/components/ui/pagination.tsx
popover.tsx → /src/components/ui/popover.tsx
progress.tsx → /src/components/ui/progress.tsx
radio-group.tsx → /src/components/ui/radio-group.tsx
resizable.tsx → /src/components/ui/resizable.tsx
scroll-area.tsx → /src/components/ui/scroll-area.tsx
select.tsx → /src/components/ui/select.tsx
sheet.tsx → /src/components/ui/sheet.tsx
sidebar.tsx → /src/components/ui/sidebar.tsx
skeleton.tsx → /src/components/ui/skeleton.tsx
slider.tsx → /src/components/ui/slider.tsx
sonner.tsx → /src/components/ui/sonner.tsx
switch.tsx → /src/components/ui/switch.tsx
table.tsx → /src/components/ui/table.tsx
tabs.tsx → /src/components/ui/tabs.tsx
textarea.tsx → /src/components/ui/textarea.tsx
toggle-group.tsx → /src/components/ui/toggle-group.tsx
toggle.tsx → /src/components/ui/toggle.tsx
tooltip.tsx → /src/components/ui/tooltip.tsx
use-mobile.ts → /src/components/ui/use-mobile.ts
```

### Step 2: Copy Figma Components

```bash
# Copy the figma folder:
/components/figma/ImageWithFallback.tsx → /src/components/figma/ImageWithFallback.tsx
```

### Step 3: Clean Up Duplicates

**Delete these root-level files/folders:**

```bash
# Remove these (keep only the /src/ versions):
/App.tsx (delete - keep /src/App.tsx)
/components/ (delete entire folder - keep /src/components/)
/styles/ (delete entire folder - keep /src/styles/)
```

### Step 4: Install & Run

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

## 📁 Final Structure Should Look Like:

```
bigfoot-trail-guide/
├── package.json ✅
├── vite.config.ts ✅
├── tsconfig.json ✅ 
├── index.html ✅
├── README.md
├── guidelines/
│   └── Guidelines.md ✅
└── src/
    ├── App.tsx ✅
    ├── main.tsx ✅
    ├── styles/
    │   └── globals.css ✅
    └── components/
        ├── Header.tsx ✅
        ├── HeroSection.tsx ✅
        ├── TrailsSection.tsx ✅
        ├── SafetySection.tsx ✅
        ├── SightingsSection.tsx ✅
        ├── VideosSection.tsx ✅
        ├── CommunitySection.tsx ✅
        ├── Footer.tsx ✅
        ├── Wireframe.tsx ✅
        ├── figma/
        │   └── ImageWithFallback.tsx (copy this)
        └── ui/
            ├── button.tsx ✅
            ├── card.tsx (copy this)
            ├── badge.tsx (copy this)
            ├── alert.tsx (copy this)
            ├── separator.tsx (copy this)
            ├── utils.ts (copy this)
            └── [all other UI components...]
```

## 🎯 Quick Copy Commands (Windows/Mac/Linux)

**For Windows (Command Prompt):**
```cmd
xcopy /s "components\ui" "src\components\ui\"
xcopy /s "components\figma" "src\components\figma\"
del /s /q "App.tsx"
rmdir /s /q "components"
rmdir /s /q "styles"
```

**For Mac/Linux (Terminal):**
```bash
cp -r components/ui src/components/
cp -r components/figma src/components/
rm App.tsx
rm -rf components
rm -rf styles
```

## 🧪 Test Your Setup

Once complete, test these features:

1. **Run the dev server**: `npm run dev`
2. **Check the site loads**: Visit `http://localhost:5173`
3. **Test wireframe toggle**: Click "Show Wireframe" button (top-right)
4. **Check all sections**: Hero, Trails, Safety, Sightings, Videos, Community
5. **Verify responsiveness**: Resize browser window
6. **Check console**: No import errors

## 🎉 Success Indicators

✅ **Development server** starts without errors  
✅ **Website loads** at localhost:5173  
✅ **Wireframe toggle** works perfectly  
✅ **All sections display** correctly  
✅ **Images load** properly  
✅ **No console errors**  
✅ **Responsive design** works  

## 📞 VS Code Extensions (Install These)

1. **ES7+ React/Redux/React-Native snippets**
2. **Tailwind CSS IntelliSense**
3. **TypeScript Importer**
4. **Auto Rename Tag**
5. **Prettier - Code formatter**
6. **ESLint**

## 🔧 VS Code Settings

Create `.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "tailwindCSS.experimental.classRegex": [
    ["cva\\(([^)]*)\\)", "[\"'`]([^\"'`]*).*?[\"'`]"],
    ["cx\\(([^)]*)\\)", "(?:'|\"|`)([^']*)(?:'|\"|`)"]
  ]
}
```

## 🎊 You're Done!

After completing these steps, you'll have:

🦶 **Complete Bigfoot Trail Guide website**  
⚡ **Fast Vite development server**  
🎨 **Tailwind CSS v4 with perfect styling**  
🧩 **Full component library**  
📱 **Responsive design**  
🔧 **TypeScript support**  
🚀 **Ready for VS Code development**

**Your wilderness adventure website is ready to explore! 🌲🏔️**
# Quick Copy Guide for VS Code Setup

## Files to Copy Manually

You need to copy the following files from your current `/components` folder to `/src/components`:

### Main Components
1. **SafetySection.tsx** → `/src/components/SafetySection.tsx`
2. **SightingsSection.tsx** → `/src/components/SightingsSection.tsx`
3. **VideosSection.tsx** → `/src/components/VideosSection.tsx`
4. **CommunitySection.tsx** → `/src/components/CommunitySection.tsx`
5. **Footer.tsx** → `/src/components/Footer.tsx`
6. **Wireframe.tsx** → `/src/components/Wireframe.tsx`
7. **WireframePage.tsx** → `/src/components/WireframePage.tsx`

### UI Components (entire folder)
Copy the entire `/components/ui/` folder to `/src/components/ui/`

### Figma Components (entire folder)
Copy the entire `/components/figma/` folder to `/src/components/figma/`

## After Copying Files

1. **Delete old files** from root:
   - Delete `/App.tsx` (now in `/src/App.tsx`)
   - Delete `/styles/` folder (now in `/src/styles/`)
   - Delete `/components/` folder (now in `/src/components/`)

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development**:
   ```bash
   npm run dev
   ```

## Final Project Structure

```
src/
├── App.tsx
├── main.tsx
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
        └── [all other UI components]
```

## Troubleshooting

If you get import errors:
- Make sure all imports use `./` for relative paths
- Check that component files are in the correct directories
- Verify all UI components are in `/src/components/ui/`

Your site should then work perfectly in VS Code with `npm run dev`!
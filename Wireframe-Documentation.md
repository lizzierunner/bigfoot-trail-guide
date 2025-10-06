# Bigfoot Trail Guide - Wireframe Documentation

## Project Overview
A comprehensive wilderness exploration website focused on trails with documented Bigfoot activity, safety guidelines, and recent sightings.

## Page Structure

### Header Section
```
┌─────────────────────────────────────────────────────────────┐
│ [🦶 Logo] Bigfoot Trail Guide    [Trails] [Safety] [Sightings] │
│                                                   [☰ Mobile] │
└─────────────────────────────────────────────────────────────┘
```
- **Components**: Logo, Navigation menu, Mobile hamburger
- **Navigation**: Trails, Safety, Sightings
- **Sticky header** for easy navigation

### Hero Section
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│           [Dark Forest Background Image]                    │
│                                                             │
│              BIGFOOT TRAIL GUIDE                           │
│         Explore the wilderness where legends roam          │
│                                                             │
│        [Explore Trails] [Safety Guidelines]                │
│                                                             │
│                        [↓]                                 │
└─────────────────────────────────────────────────────────────┘
```
- **Full viewport height** with parallax forest imagery
- **Large typography** for impact
- **Two primary CTAs** for main user paths
- **Scroll indicator** to guide users

### Trails Section (#trails)
```
┌─────────────────────────────────────────────────────────────┐
│                    Popular Bigfoot Trails                   │
│           Explore carefully selected hiking trails          │
│                                                             │
│ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐            │
│ │[Trail Image]│ │[Trail Image]│ │[Trail Image]│            │
│ │             │ │             │ │             │            │
│ │Olympic Penn.│ │Blue Ridge   │ │Cascade Range│            │
│ │Washington   │ │N. Carolina  │ │Oregon       │            │
│ │Moderate     │ │Challenging  │ │Easy         │            │
│ │6-8 hours    │ │10-12 hours  │ │4-6 hours    │            │
│ │23 sightings │ │15 sightings │ │31 sightings │            │
│ └─────────────┘ └─────────────┘ └─────────────┘            │
└─────────────────────────────────────────────────────────────┘
```
- **Card-based layout** for each trail
- **Key metrics** prominently displayed
- **Difficulty badges** for quick assessment
- **Responsive grid** (3 cols desktop, 2 tablet, 1 mobile)

### Safety Section (#safety)
```
┌─────────────────────────────────────────────────────────────┐
│                     Safety Guidelines                       │
│          Wilderness exploration requires preparation        │
│                                                             │
│ ⚠️  Important Safety Notice                                 │
│     Always inform someone of your hiking plans...          │
│                                                             │
│ ┌─────────────┐ ┌─────────────┐                           │
│ │[📻] Comm.   │ │[✚] First Aid│                           │
│ │Satellite... │ │Pack comp... │                           │
│ └─────────────┘ └─────────────┘                           │
│ ┌─────────────┐ ┌─────────────┐                           │
│ │[🗺️] Nav.    │ │[🔦] Light   │                           │
│ │Bring phys...│ │Pack multi...│                           │
│ └─────────────┘ └─────────────┘                           │
│                                                             │
│ 🛡️  Wildlife Encounter Protocol                           │
│     • Remain calm and do not make sudden movements         │
│     • Do not attempt to follow or approach                 │
└─────────────────────────────────────────────────────────────┘
```
- **Alert component** for critical safety info
- **Icon-based cards** for visual scanning
- **Protocol section** with clear instructions
- **2x2 grid** for safety tips

### Sightings Section (#sightings)
```
┌─────────────────────────────────────────────────────────────┐
│                     Recent Sightings                        │
│        Stay informed about latest documented encounters     │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ [👁️] Visual Encounter          [High Credibility] [2 Wit]│ │
│ │ March 15, 2025 📅                                       │ │
│ │ 📍 Mount Hood National Forest, OR                       │ │
│ │ Two hikers reported seeing a large, bipedal figure...   │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ [🔊] Audio Encounter           [Med Credibility] [4 Wit] │ │
│ │ February 28, 2025 📅                                    │ │
│ │ 📍 Olympic National Park, WA                            │ │
│ │ Campers heard unusual vocalizations and wood...         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│        📧 sightings@bigfoottrails.com                      │
└─────────────────────────────────────────────────────────────┘
```
- **Timeline-style layout** for chronological viewing
- **Type icons** (Visual, Audio, Physical Evidence)
- **Credibility badges** for reliability assessment
- **Contact info** for user submissions

### Footer Section
```
┌─────────────────────────────────────────────────────────────┐
│ [🦶] Bigfoot Trail Guide          Quick Links    Resources  │
│ Your comprehensive resource       Trail Maps     Equipment  │
│ for exploring wilderness...       Safety Guide   Weather    │
│                                   Sightings      Guides     │
│ [Facebook] [Twitter] [IG] [Mail]  Research       Contact    │
│                                                             │
│ ──────────────────────────────────────────────────────────  │
│ © 2025 Bigfoot Trail Guide    [Privacy] [Terms] [Disclaimer]│
└─────────────────────────────────────────────────────────────┘
```
- **4-column layout** on desktop
- **Brand description** and social links
- **Organized link sections** for navigation
- **Legal links** and copyright

## Design System

### Colors
- **Primary**: Dark forest (#030213)
- **Background**: Clean white/dark mode support
- **Accent**: Muted earth tones
- **Alert**: Orange for safety warnings

### Typography
- **Headers**: Medium weight, clean sans-serif
- **Body**: Regular weight, readable line-height
- **Responsive scaling** across devices

### Components Used
- **Cards**: Trail info, safety tips, sightings
- **Badges**: Difficulty, credibility, witness count
- **Alerts**: Safety warnings and notices
- **Buttons**: Primary CTAs and navigation

### Responsive Breakpoints
- **Mobile**: Single column, stacked navigation
- **Tablet**: 2-column grids, condensed spacing
- **Desktop**: Full 3-column layout, expanded content

## User Flow
1. **Landing** → Hero section with immediate value prop
2. **Explore** → Trail cards with filtering capabilities
3. **Prepare** → Safety guidelines and protocols
4. **Research** → Recent sightings and documentation
5. **Contact** → Footer links for further engagement

## Key Features
- **Responsive design** for all devices
- **Accessibility** with proper ARIA labels
- **Performance optimized** images and components
- **SEO friendly** structure and content
- **Dark mode support** via CSS variables
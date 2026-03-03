# Airbnb Property Listing Explorer

A sophisticated property discovery interface built with React, TypeScript, and Tailwind CSS, featuring modern editorial design aesthetics and smooth user interactions.

## Features

### Core Components
- **Hero Search Bar**: Sticky search interface with location, date, and guest selection
- **Filter Pills**: Horizontal scrollable filters for price, property type, amenities, and instant book
- **Property Grid**: Masonry-style responsive card layout with staggered animations
- **Property Cards**: Interactive cards with image crossfade on hover, wishlist functionality, and elevation effects
- **Quick View Modal**: Slide-up modal with image carousel, amenity display, and booking CTA
- **Map View**: Alternative view with property markers and hover previews
- **Search Modal**: Full-screen overlay for detailed search criteria input

### Interactions
- **Responsive Search**: Expandable search bar with autocomplete and calendar picker
- **Filter System**: Granular filtering with count badges and bottom sheet UI
- **Card Hover Effects**: Scale and shadow transitions with secondary image reveal
- **Wishlist Toggle**: Heart animation with scale burst and persistent state
- **Infinite Scroll**: Automatic loading of more properties as user scrolls
- **View Toggle**: Seamless switch between list and map views

### Design System
- **Typography**: Crimson Pro (serif) for headings, Manrope (sans-serif) for body
- **Color Palette**: Warm cream background (#FAF8F5), Airbnb coral accent (#FF385C)
- **Spacing**: Generous whitespace (80px sections, 24px cards, 16px padding)
- **Motion**: Staggered fade-up animations, 200ms transitions, spring physics
- **Elevation**: Multi-level shadow system for depth perception

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Framer Motion** for advanced animations
- **shadcn/ui** component library
- **Lucide React** for icons
- **React Router** for navigation

## Project Structure

```
src/
├── components/
│   ├── property/
│   │   ├── HeroSearchBar.tsx      # Sticky search header
│   │   ├── SearchModal.tsx         # Full-screen search overlay
│   │   ├── FilterPills.tsx         # Horizontal filter bar
│   │   ├── PropertyCard.tsx        # Individual property card
│   │   ├── PropertyGrid.tsx        # Grid layout with loading states
│   │   ├── QuickViewModal.tsx      # Property detail modal
│   │   ├── MapView.tsx             # Map view with markers
│   │   ├── MapToggleFab.tsx        # Floating action button
│   │   └── PropertyExplorer.tsx    # Main container component
│   ├── ui/                         # shadcn/ui components
│   └── home.tsx                    # Home page wrapper
├── data/
│   └── mockProperties.ts           # Property mock data
├── types/
│   └── property.ts                 # TypeScript interfaces
└── hooks/
    └── useInfiniteScroll.ts        # Infinite scroll logic
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Design Principles

1. **Editorial Sophistication**: Serif typography and generous whitespace create a premium feel
2. **Visual Storytelling**: Large, high-quality images are the hero elements
3. **Tactile Interactions**: Every interaction feels responsive with appropriate feedback
4. **Performance**: Optimized loading with skeleton states and lazy loading
5. **Accessibility**: Semantic HTML, keyboard navigation, and ARIA labels

## Future Enhancements

- Real backend integration for property data
- User authentication and persistent wishlists
- Advanced map integration with clustering
- Property comparison feature
- Reviews and ratings system
- Booking flow implementation
- Mobile app version

## License

MIT


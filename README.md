# MK Yacht Charters - Luxury Yacht Charter Website

A premium, fully responsive React website for MK Yacht Charters featuring luxury yacht listings, booking forms, and elegant design.

## Features

- **Home Page** with hero video, services, media section, benefits, testimonials, and contact form
- **Fleet Page** displaying all available yachts
- **Yacht Detail Pages** with comprehensive information, galleries, rates, and specifications
- **Booking Forms** for charter enquiries and yacht viewings
- **Fully Responsive** design for desktop, tablet, and mobile
- **Smooth Animations** and modern UI/UX

## Tech Stack

- React 18
- React Router DOM
- Vite
- CSS3 with custom properties

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

## Project Structure

```
src/
  components/
    Layout/
      Header.jsx
      Footer.jsx
      Layout.jsx
    Hero.jsx
    ServiceCard.jsx
    MediaSection.jsx
    Benefits.jsx
    Testimonials.jsx
    CTASection.jsx
    ContactSection.jsx
    YachtCard.jsx
    YachtGallery.jsx
    YachtSpecs.jsx
    FormInput.jsx
  pages/
    Home.jsx
    Yachts.jsx
    YachtDetail.jsx
    BookNow.jsx
    BookViewing.jsx
  data/
    yachts.js
  App.jsx
  main.jsx
  index.css
```

## Assets

Place your images and videos in the `public/assets/` directory:
- Videos: `hero.mp4`, `yacht-tour.mp4`
- Images: See `public/assets/README.md` for the complete list

## Color Palette

- Navy: `#1a2a4a`
- Beige: `#f5f1e8`
- Gold: `#d4af37`
- Soft Gold: `#e8d5a3`

## Routes

- `/` - Home page
- `/yachts` - Fleet overview
- `/yachts/:slug` - Individual yacht detail page
- `/book` - Book Now form
- `/viewing` - Book a Viewing form

## License

© 2024 MK Yacht Charters


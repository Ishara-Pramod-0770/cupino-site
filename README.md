# Cupino Central Cafe Website 🍵

A beautiful, modern website for Cupino Central Cafe in Surry Hills, Sydney. Built with React and Tailwind CSS featuring smooth animations and a warm, cozy design aesthetic.

![Cupino Website](https://img.shields.io/badge/React-18-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-3.4-teal) ![Vite](https://img.shields.io/badge/Vite-5-purple)

## ✨ Features

- **Modern Design**: Warm coffee-themed color palette with cream, terracotta, and rich brown tones
- **Smooth Animations**: Scroll-triggered animations, hover effects, and floating elements
- **Fully Responsive**: Looks great on mobile, tablet, and desktop
- **Interactive Menu**: Category tabs with animated menu cards
- **Contact Form**: Functional contact form with validation
- **Performance Optimized**: Built with Vite for fast loading

## 🎨 Design Highlights

- Custom color palette matching coffee shop aesthetics
- Playfair Display + Lato font pairing
- Glass-morphism effects
- SVG illustrations and icons
- Grain texture overlay for vintage feel
- Steam animations on hero coffee cup

## 📁 Project Structure

```
cupino-website/
├── public/
│   └── coffee-icon.svg          # Favicon
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Navigation with scroll effects
│   │   ├── Hero.jsx             # Landing section with animations
│   │   ├── About.jsx            # About section with features
│   │   ├── Menu.jsx             # Interactive menu with categories
│   │   ├── Gallery.jsx          # Photo gallery grid
│   │   ├── Hours.jsx            # Opening hours & location
│   │   ├── Contact.jsx          # Contact form
│   │   └── Footer.jsx           # Footer with links
│   ├── App.jsx                  # Main app component
│   ├── main.jsx                 # React entry point
│   └── index.css                # Tailwind + custom styles
├── index.html                   # HTML template
├── package.json                 # Dependencies
├── vite.config.js               # Vite configuration
├── tailwind.config.js           # Tailwind customization
├── postcss.config.js            # PostCSS configuration
└── README.md                    # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Navigate to project directory:**
   ```bash
   cd cupino-website
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Visit `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## 🎨 Customization

### Colors

Edit `tailwind.config.js` to modify the color palette:

```javascript
colors: {
  'coffee': { /* brown shades */ },
  'cream': { /* beige shades */ },
  'terracotta': { /* orange-red shades */ },
  'olive': { /* green shades */ },
}
```

### Fonts

The project uses Google Fonts:
- **Display**: Playfair Display (headings)
- **Body**: Lato (text)

### Animations

Custom animations are defined in:
- `tailwind.config.js` (keyframes and animation classes)
- `src/index.css` (custom CSS animations)

## 📱 Sections

1. **Hero**: Animated landing with coffee cup illustration
2. **About**: Story section with feature cards
3. **Menu**: Tabbed menu with coffee, food, drinks, and sweets
4. **Gallery**: Hover-effect photo grid
5. **Hours**: Opening times with current day highlight
6. **Contact**: Form with social links
7. **Footer**: Navigation and contact info

## 🛠️ Technologies

- **React 18**: UI library
- **Vite 5**: Build tool
- **Tailwind CSS 3.4**: Utility-first CSS
- **PostCSS**: CSS processing
- **Autoprefixer**: CSS vendor prefixing

## 📄 License

This project is created for Cupino Central Cafe.

---

Made with ☕ and ❤️ for Cupino Central Cafe, Surry Hills, Sydney

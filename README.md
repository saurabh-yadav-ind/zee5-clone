# ZEE5 Clone - React Application

A complete React application that replicates the ZEE5 streaming platform interface using Tailwind CSS for styling.

## Features

### 🎬 Hero Carousel
- Auto-sliding carousel with 6 featured content slides
- Navigation arrows and dot indicators
- Smooth transitions and animations
- Responsive design for all screen sizes

### 🎯 Trending Content Section
- Horizontal scrolling content grid
- Hover effects with overlay information
- Watch and Share buttons on hover
- Smooth scroll navigation with arrow controls

### 🧭 Navigation Header
- ZEE5 logo and main navigation menu
- Interactive search bar with focus effects
- Language toggle (Hindi/English)
- Login and Buy Plan buttons
- Responsive mobile menu

### 📱 Footer
- App download links (Google Play Store & Apple App Store)
- Social media links (Facebook, Instagram, Twitter, YouTube)
- Comprehensive content links organized by categories
- Copyright information

### 🎨 Design Features
- Dark theme matching ZEE5's brand colors
- Smooth hover animations and transitions
- Custom scrollbar styling
- Mobile-first responsive design
- Font Awesome icons integration

## Technologies Used

- **React 18** - Frontend framework
- **Vite** - Build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Font Awesome** - Icon library
- **JavaScript ES6+** - Modern JavaScript features

## Getting Started

### Prerequisites
- Node.js (v18.12.1 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd zee5-clone
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
zee5-clone/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation header component
│   │   ├── HeroCarousel.jsx    # Hero section carousel
│   │   ├── TrendingContent.jsx # Trending content grid
│   │   └── Footer.jsx          # Footer component
│   ├── data/
│   │   └── content.js          # Content data and images
│   ├── App.jsx                 # Main application component
│   ├── index.css               # Global styles and Tailwind imports
│   └── main.jsx                # Application entry point
├── public/                     # Static assets
├── tailwind.config.js          # Tailwind CSS configuration
├── postcss.config.js           # PostCSS configuration
└── package.json                # Project dependencies and scripts
```

## Customization

### Colors
The application uses custom ZEE5 brand colors defined in `tailwind.config.js`:
- `zee5-purple`: #8230C6
- `zee5-dark`: #0F0617
- `zee5-gray`: #545057
- `zee5-light-gray`: #D5D5D5
- `zee5-text`: #9185A3

### Content
Update the content data in `src/data/content.js` to modify:
- Hero carousel slides
- Trending content items
- Footer links and categories

### Styling
Custom CSS classes are defined in `src/index.css` for:
- Scrollbar styling
- Hover effects
- Mobile optimizations
- Custom animations

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is for educational purposes only. All content and images belong to ZEE Entertainment Enterprises Limited.

## Acknowledgments

- ZEE5 for the original design inspiration
- Tailwind CSS for the utility-first CSS framework
- Font Awesome for the icon library
- React team for the amazing framework
# Biccas - Professional Landing Page

A modern, responsive landing page built with HTML5, SCSS, and Vanilla JavaScript. This project demonstrates professional frontend development practices with clean code structure, semantic HTML, and pixel-perfect design implementation.

## 🚀 Features

- **Pixel-Perfect Design**: Faithful recreation of the provided Figma design
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Modern Architecture**: Clean, maintainable code structure
- **Performance Optimized**: Lightweight and fast-loading
- **Accessibility**: WCAG compliant with proper ARIA labels and keyboard navigation
- **Interactive Elements**: Smooth animations and hover effects
- **Mobile-First**: Responsive design with mobile menu

## 🛠️ Tech Stack

- **HTML5**: Semantic markup with accessibility features
- **SCSS**: Modular stylesheet architecture with variables and mixins
- **Vanilla JavaScript**: No frameworks, pure ES6+ JavaScript
- **CSS Grid & Flexbox**: Modern layout techniques
- **CSS Custom Properties**: Dynamic theming support

## 📁 Project Structure

```
biccas/
├── assets/
│   ├── css/
│   │   └── main.css          # Compiled CSS
│   ├── js/
│   │   └── main.js           # Main JavaScript file
│   └── scss/
│       ├── abstracts/        # Variables, mixins, functions
│       │   ├── _variables.scss
│       │   ├── _mixins.scss
│       │   └── _functions.scss
│       ├── base/             # Reset, typography, base styles
│       │   ├── _reset.scss
│       │   ├── _typography.scss
│       │   └── _base.scss
│       ├── layout/           # Layout components
│       │   ├── _container.scss
│       │   ├── _header.scss
│       │   └── _hero.scss
│       ├── components/       # Reusable components
│       │   ├── _buttons.scss
│       │   ├── _logo.scss
│       │   └── _navigation.scss
│       ├── utilities/        # Helper classes
│       │   └── _helpers.scss
│       └── main.scss         # Main SCSS file
├── index.html                # Main HTML file
├── package.json              # Project configuration
└── README.md                 # Project documentation
```

## 🎨 Design System

### Colors

- **Primary**: #4CAF50 (Teal/Mint Green)
- **Primary Light**: #81C784
- **Primary Dark**: #388E3C
- **Text Primary**: #333333
- **Text Secondary**: #666666
- **Text Muted**: #999999

### Typography

- **Font Family**: Inter (Google Fonts)
- **Font Weights**: 300, 400, 500, 600, 700
- **Responsive Typography**: Fluid scaling across devices

### Spacing

- **Consistent Scale**: 4px base unit (0.25rem, 0.5rem, 1rem, 1.5rem, 2rem, 3rem, 4rem, 6rem)

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd biccas
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Build the project**

   ```bash
   npm run build
   ```

4. **Start development server**

   ```bash
   npm run dev
   ```

5. **Serve the project**
   ```bash
   npm run serve
   ```

### Available Scripts

- `npm run build` - Compile SCSS to CSS (compressed)
- `npm run dev` - Watch SCSS files and compile (expanded)
- `npm run serve` - Start local server on port 8000
- `npm start` - Build and serve the project

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🎯 Key Components

### Header

- Fixed navigation with backdrop blur
- Responsive mobile menu
- Smooth scroll effects
- Logo and navigation links

### Hero Section

- Compelling headline and description
- Call-to-action buttons
- Interactive dashboard mockup
- Gradient background

### Buttons

- Multiple variants (primary, secondary, text, ghost)
- Hover and focus states
- Loading states
- Icon support

## ♿ Accessibility Features

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Focus management
- Screen reader compatibility
- Skip links
- High contrast support

## 🔧 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📈 Performance

- Optimized CSS with compression
- Minimal JavaScript footprint
- Efficient animations using CSS transforms
- Lazy loading for images
- Minimal HTTP requests

## 🎨 Customization

### Colors

Update the color variables in `assets/scss/abstracts/_variables.scss`:

```scss
$primary-color: #4caf50;
$text-primary: #333333;
// ... other colors
```

### Typography

Modify font settings in the same variables file:

```scss
$font-family: "Inter", sans-serif;
$font-size-base: 1rem;
// ... other typography settings
```

### Spacing

Adjust the spacing scale:

```scss
$spacing-xs: 0.25rem; // 4px
$spacing-sm: 0.5rem; // 8px
// ... other spacing values
```

## 🚀 Deployment

The project is ready for deployment to any static hosting service:

- **Netlify**: Drag and drop the project folder
- **Vercel**: Connect your Git repository
- **GitHub Pages**: Push to a GitHub repository
- **AWS S3**: Upload the built files

## 📝 Code Quality

- **Semantic HTML**: Proper use of HTML5 elements
- **BEM Methodology**: Consistent CSS naming convention
- **Modular SCSS**: Organized stylesheet architecture
- **ES6+ JavaScript**: Modern JavaScript features
- **Performance Optimized**: Efficient code and assets

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

**Senior JavaScript Developer**

- 10+ years of experience
- Google-level coding standards
- Clean, maintainable code
- Professional development practices

---

_Built with ❤️ using modern web technologies_

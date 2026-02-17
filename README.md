# eccentro - Connecting Indians Living Abroad

A modern, responsive website for eccentro, the platform that connects Indians worldwide through community, services, and shared experiences.

## 🌟 Features

- **Responsive Design** - Optimized for all devices with mobile-first approach
- **Smooth Animations** - Clean scroll-triggered animations and smooth transitions
- **Modern UI/UX** - Glass morphism effects, gradient backgrounds, and professional design
- **Performance Optimized** - Fast loading with image preloading and optimized assets
- **Accessibility** - Touch-friendly targets and keyboard navigation support

## 🚀 Tech Stack

### Programming Languages
- **TypeScript** - Primary language for all React components and logic
- **JavaScript** - Configuration files and build scripts
- **CSS** - Styling with Tailwind CSS utilities and custom animations
- **HTML** - JSX templates within React components

### Frontend Technologies
- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe development with strict type checking
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework with custom configurations
- **Lucide React** - Beautiful, customizable SVG icons
- **Custom Hooks** - Reusable logic for animations and scroll effects

### Development Tools
- **ESLint** - Code linting and quality assurance
- **PostCSS** - CSS processing and optimization
- **Autoprefixer** - Automatic vendor prefixing
- **TypeScript Compiler** - Type checking and compilation

## 📱 Sections

1. **Hero Section** - Eye-catching landing with download CTA
2. **App Overview** - "Building Bridges, Creating Home" story
3. **Features** - Community Groups, Events, Cloud Kitchen, Local Services, Business Platform
4. **Grocery Feature** - Smart shopping with AI-powered recognition
5. **Global Connection** - Worldwide community stats and user profiles
6. **Download** - App store links and community stats
7. **Footer** - Navigation links and social media

## 🎨 Design Features

### Responsive Breakpoints
- `xs`: 320px (Extra small devices)
- `sm`: 640px (Small devices)
- `md`: 768px (Medium devices)
- `lg`: 1024px (Large devices)
- `xl`: 1280px (Extra large devices)
- `2xl`: 1536px (2X large devices)
- `tablet`: 896px (Custom tablet breakpoint)

### Animation System
- **Scroll-triggered animations** using Intersection Observer
- **Staggered animations** for lists and grids
- **Smooth easing curves** with custom cubic-bezier timing
- **Performance optimized** with hardware acceleration

### Color Scheme
- **Primary**: Blue gradient (`from-blue-600 to-blue-700`)
- **Secondary**: Cyan accents (`from-blue-400 to-cyan-400`)
- **Background**: Black with gradient overlays
- **Text**: White with gray variations for hierarchy

## 🛠️ Installation & Setup

### Prerequisites
Before running this project, make sure you have the following installed:
- **Node.js** (version 16.0 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn** package manager
- **Git** for version control

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/preetham711/eccentro.git
   cd eccentro
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or if you prefer yarn
   yarn install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or with yarn
   yarn dev
   ```
   
   The development server will start at `http://localhost:5173/`
   
   You should see output similar to:
   ```
   VITE v4.x.x  ready in xxx ms
   
   ➜  Local:   http://localhost:5173/
   ➜  Network: use --host to expose
   ```

4. **Open in browser**
   - Navigate to `http://localhost:5173/` in your web browser
   - The website should load with all animations and responsive features

### Available Scripts

```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Type checking
npm run type-check

# Lint code
npm run lint

# Format code
npm run format
```

### Production Build

1. **Build the project**
   ```bash
   npm run build
   ```
   
   This creates a `dist/` folder with optimized production files.

2. **Preview production build**
   ```bash
   npm run preview
   ```
   
   This serves the production build locally at `http://localhost:4173/`

3. **Deploy**
   Upload the contents of the `dist/` folder to your web server or hosting platform.

### Development Workflow

1. **Start development server**
   ```bash
   npm run dev
   ```

2. **Make changes** to files in the `src/` directory

3. **Hot reload** - Changes will automatically reflect in the browser

4. **Build and test** before deploying
   ```bash
   npm run build
   npm run preview
   ```

### Troubleshooting

**Port already in use:**
```bash
# If port 5173 is busy, Vite will automatically use the next available port
# Or specify a different port:
npm run dev -- --port 3000
```

**Node version issues:**
```bash
# Check your Node.js version
node --version

# Should be 16.0 or higher
# Update Node.js if needed from https://nodejs.org/
```

**Dependencies issues:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Build errors:**
```bash
# Check for TypeScript errors
npm run type-check

# Check for linting issues
npm run lint
```

## 📁 Project Structure

```
project/
├── src/                    # Source code (TypeScript/TSX)
│   ├── components/         # Reusable UI components (TypeScript)
│   │   ├── Button.tsx
│   │   ├── Navigation.tsx
│   │   ├── ImageWithFallback.tsx
│   │   └── illustrations/  # Custom SVG illustrations (TypeScript)
│   ├── sections/          # Page sections (TypeScript)
│   │   ├── Hero.tsx
│   │   ├── Features.tsx
│   │   ├── GlobalConnection.tsx
│   │   └── Footer.tsx
│   ├── hooks/             # Custom React hooks (TypeScript)
│   │   ├── useScrollAnimation.ts
│   │   └── useAdvancedAnimations.ts
│   ├── utils/             # Utility functions (TypeScript)
│   │   └── imagePreloader.ts
│   ├── App.tsx            # Main app component (TypeScript)
│   ├── main.tsx          # App entry point (TypeScript)
│   └── index.css         # Global styles and animations (CSS)
├── images/                # Static images and assets
├── public/               # Public assets (HTML, images)
├── tailwind.config.js    # Tailwind configuration (JavaScript)
├── vite.config.ts       # Vite configuration (TypeScript)
├── tsconfig.json        # TypeScript configuration
├── postcss.config.js    # PostCSS configuration (JavaScript)
├── eslint.config.js     # ESLint configuration (JavaScript)
└── package.json         # Dependencies and scripts (JSON)
```

### File Extensions Used
- **`.tsx`** - TypeScript React components with JSX
- **`.ts`** - TypeScript files (hooks, utilities, configs)
- **`.css`** - Cascading Style Sheets
- **`.js`** - JavaScript configuration files
- **`.json`** - JSON configuration and data files

## 🎯 Key Components

### Navigation
- Responsive header with scroll effects
- Size reduction on scroll (h-20 → h-16)
- Glass morphism background when scrolled
- Mobile-friendly hamburger menu

### Features Section
- 5 main features with alternating layouts
- Real images from Unsplash with fallback system
- Scroll-triggered staggered animations
- Mobile-optimized responsive design

### Global Connection
- Country statistics with clean card design
- Community avatars with error handling
- Glass morphism UI elements
- Smooth animations for stats reveal

### Footer
- 4-column responsive layout
- Social media integration
- Gradient text branding
- Touch-friendly navigation links

## 🔧 Custom Hooks

### useScrollAnimation
```typescript
const { elementRef, isVisible } = useScrollAnimation({
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px',
  triggerOnce: true
});
```

### useStaggeredAnimation
```typescript
const { containerRef, visibleItems } = useStaggeredAnimation(5, 200);
```

## 🎨 CSS Features

- **Custom animations** with smooth easing curves
- **Glass morphism effects** with backdrop-blur
- **Gradient utilities** for modern visual effects
- **Responsive typography** system
- **Touch-friendly targets** (minimum 44px)
- **Performance optimizations** with will-change properties

## 📱 Social Media Links

- **Instagram**: [@eccentro.app](https://www.instagram.com/eccentro.app)
- **Email**: eccentro.app@gmail.com
- **Facebook**: /eccentro
- **Twitter**: @eccentro
- **LinkedIn**: /company/eccentro

## 🚀 Performance Features

- **Image preloading** for faster initial load
- **Lazy loading** for images below the fold
- **Optimized animations** with hardware acceleration
- **Efficient re-renders** with React hooks
- **Minimal bundle size** with tree shaking

## 🎯 Browser Support

- **Modern browsers** (Chrome, Firefox, Safari, Edge)
- **Mobile browsers** (iOS Safari, Chrome Mobile)
- **Responsive design** for all screen sizes
- **Progressive enhancement** for older browsers

## 📄 License

This project is proprietary software for eccentro. All rights reserved.

## 🤝 Contributing

This is a private project. For any questions or contributions, please contact the development team.

---

**Built with ❤️ for Indians worldwide**

*Connecting communities, one click at a time.*

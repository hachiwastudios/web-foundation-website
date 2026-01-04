# Hachi wa Studios Web Foundation - Official Website

Official website for the @hachiwastudios/web-foundation package, built with React + Vite.

## 🚀 Features

- **7 Complete Pages**: Home, Documentation, Playground, Learning, Changelog, Showcase, Contact
- **15 Professional Themes**: Switchable themes with CSS variables
- **Interactive Playground**: Live code editor with real-time preview
- **Responsive Design**: Mobile-first approach, works on all devices
- **SEO Optimized**: Meta tags and helmet integration
- **Fast & Modern**: Built with React 18 and Vite 5

## 📁 Project Structure

```
hachiwastudios-website/
├── public/
│   └── themes.css              # All 15 theme definitions
│
├── src/
│   ├── components/
│   │   ├── common/             # Header, Footer, ThemeSwitcher
│   │   └── Layout.jsx          # Main layout wrapper
│   │
│   ├── pages/                  # All page components
│   │   ├── Home.jsx
│   │   ├── Documentation.jsx
│   │   ├── Playground.jsx
│   │   ├── Learning.jsx
│   │   ├── Changelog.jsx
│   │   ├── Contributions.jsx
│   │   ├── Contact.jsx
│   │   └── NotFound.jsx
│   │
│   ├── context/
│   │   └── ThemeContext.jsx   # Global theme management
│   │
│   ├── styles/
│   │   └── custom.css         # Custom styles
│   │
│   ├── App.jsx                # Main app component
│   ├── main.jsx               # Entry point
│   └── router.jsx             # Route configuration
│
├── index.html
├── vite.config.js
└── package.json
```

## 🛠️ Installation & Setup

### Prerequisites

- Node.js 16+
- npm or yarn

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The site will be available at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The build files will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## 🎨 All 15 Themes

The website includes all 15 themes from the Web Foundation package:

1. **default** - Clean blue for e-commerce
2. **dark** - Modern dark mode
3. **portfolio** - Elegant gold/black
4. **girly** - Soft pink/purple
5. **gaming** - Neon purple/green
6. **hacker** - Matrix green terminal
7. **corporate** - Professional navy
8. **nature** - Earthy greens
9. **creative** - Vibrant orange
10. **minimal** - Clean black/white
11. **sunset** - Warm yellows
12. **tech** - Vibrant sky blue
13. **pastel** - Soft lavender/pink
14. **ocean** - Deep ocean blue
15. **retro** - Vintage orange/mustard

Switch themes using the theme selector in the header!

## 📄 Pages Overview

### Home (`/`)
- Hero section with CTA buttons
- Feature showcase (6 main features)
- Quick start guide
- Statistics section
- Call to action

### Documentation (`/docs`)
- Comprehensive documentation browser
- Sidebar navigation
- Code examples
- All features explained

### Playground (`/playground`)
- Live code editor (textarea-based)
- Real-time preview
- Theme switching
- Auto-save to localStorage
- Copy code functionality

### Learning (`/learn`)
- Tutorial cards
- Learning paths (Beginner, Intermediate, Advanced)
- Additional resources

### Changelog (`/changelog`)
- Version history
- Release notes
- Feature updates

### Showcase (`/contributions`)
- Community projects
- Category filters
- Project submission form

### Contact (`/contact`)
- Contact options
- Support channels
- FAQ section

## 🚀 Deployment

### Deploy to Netlify

1. Push your code to GitHub
2. Connect your repository to Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy!

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to GitHub Pages

1. Update `vite.config.js`:
   ```js
   export default defineConfig({
     base: '/your-repo-name/',
     // ... other config
   });
   ```
2. Run `npm run build`
3. Push the `dist` folder to `gh-pages` branch

## 🎯 Key Features Explained

### Theme Management

The website uses React Context API for global theme management. The theme is:
- Stored in localStorage
- Applied to the `<html>` element via `data-theme` attribute
- Available to all components via `useTheme()` hook

### Playground

The playground features:
- Real-time code editing
- Live preview in iframe
- Auto-save every 1 second
- Copy code functionality
- Theme switching for preview
- Split-pane layout (code editor + preview)

### Responsive Design

- Mobile-first CSS utilities
- Hamburger menu for mobile
- Responsive grid layouts
- Breakpoints: mobile (< 768px), tablet (768px - 1024px), desktop (> 1024px)

## 🔧 Technologies Used

- **React 18** - UI library
- **Vite 5** - Build tool
- **React Router 6** - Routing
- **React Helmet Async** - SEO meta tags
- **CSS Variables** - Theme system
- **LocalStorage** - Persistence

## 📝 Development Notes

### Adding New Pages

1. Create page component in `src/pages/`
2. Add route in `src/router.jsx`
3. Add navigation link in `src/components/common/Header.jsx`

### Adding New Themes

1. Add theme definition in `public/themes.css`
2. Add theme option in `src/context/ThemeContext.jsx`

### Customizing Styles

- Edit `src/styles/custom.css` for global styles
- Edit component inline styles for component-specific styling

## 🐛 Known Issues

- Monaco Editor not integrated (using textarea for now)
- Some images/icons are placeholders
- Documentation content needs expansion

## 📦 Package Information

This website showcases the **@hachiwastudios/web-foundation** package:

- **Version**: 1.0.0
- **Package Size**: ~30KB
- **Features**: 15 themes, 800+ utilities, 50+ icons, 20+ JS features
- **npm**: https://www.npmjs.com/package/@hachiwastudios/web-foundation
- **GitHub**: https://github.com/hachiwastudios/web-foundation

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📧 Contact

- **Email**: hachiwastudios@gmail.com
- **Website**: https://hachiwastudios.netlify.app/
- **GitHub**: https://github.com/hachiwastudios

## 📄 License

MIT License - Free to use for any project!

---

**Built with ❤️ by Hachi wa Studios**

*Professional web development tools for modern developers*

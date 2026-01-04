# Hachi wa Studios Web Foundation - Website Development Plan

**Project:** Official website for @hachiwastudios/web-foundation package
**Tech Stack:** React + Vite + @hachiwastudios/web-foundation
**Type:** Frontend-only (Static Site)

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Tech Stack & Dependencies](#tech-stack--dependencies)
3. [Project Structure](#project-structure)
4. [Pages & Features](#pages--features)
5. [Component Architecture](#component-architecture)
6. [Integration Strategy](#integration-strategy)
7. [Routing & Navigation](#routing--navigation)
8. [Playground Implementation](#playground-implementation)
9. [Responsive Design](#responsive-design)
10. [Deployment Strategy](#deployment-strategy)
11. [Development Phases](#development-phases)

---

## 1. Project Overview

### Website Purpose
Official hub for the Hachi wa Studios Web Foundation package featuring:
- Package showcase and feature demonstrations
- Interactive documentation browser
- Live code playground
- Learning resources and tutorials
- Community contributions showcase
- Changelog/version history
- Contact information

### Target Audience
- Web developers (3+ months experience)
- Designers looking for utility frameworks
- Students learning web development
- Contributors to the package

---

## 2. Tech Stack & Dependencies

### Core Technologies
```json
{
  "framework": "React 18+",
  "buildTool": "Vite 5+",
  "styling": "@hachiwastudios/web-foundation",
  "routing": "react-router-dom",
  "codeEditor": "monaco-editor-react OR @uiw/react-codemirror",
  "syntaxHighlighting": "prismjs OR highlight.js",
  "icons": "Built-in SVG sprites from package",
  "stateManagement": "React Context API (lightweight)",
  "utilities": "clsx (for conditional classes)"
}
```

### Additional Dependencies
```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.0",
    "@hachiwastudios/web-foundation": "^1.0.0",
    "@monaco-editor/react": "^4.6.0",
    "prismjs": "^1.29.0",
    "clsx": "^2.0.0",
    "react-helmet-async": "^2.0.0",
    "framer-motion": "^10.16.0 (optional for animations)"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.0",
    "vite": "^5.0.0",
    "eslint": "^8.55.0"
  }
}
```

---

## 3. Project Structure

```
hachiwastudios-website/
├── public/
│   ├── favicon.ico
│   ├── logo.svg
│   └── og-image.png                    # Social media preview
│
├── src/
│   ├── assets/
│   │   ├── icons.svg                   # From package
│   │   └── images/
│   │       ├── hero-bg.svg
│   │       ├── screenshots/
│   │       └── contributors/
│   │
│   ├── components/
│   │   ├── common/
│   │   │   ├── Header.jsx              # Main navigation
│   │   │   ├── Footer.jsx
│   │   │   ├── ThemeSwitcher.jsx
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Modal.jsx
│   │   │   └── CodeBlock.jsx           # Syntax highlighted code
│   │   │
│   │   ├── home/
│   │   │   ├── Hero.jsx
│   │   │   ├── Features.jsx
│   │   │   ├── ThemeShowcase.jsx
│   │   │   ├── QuickStart.jsx
│   │   │   └── Stats.jsx               # Download stats, stars, etc.
│   │   │
│   │   ├── playground/
│   │   │   ├── Editor.jsx              # Monaco/CodeMirror wrapper
│   │   │   ├── Preview.jsx             # Live preview iframe
│   │   │   ├── Toolbar.jsx             # Save, reset, share buttons
│   │   │   ├── TemplateSelector.jsx    # Pre-built examples
│   │   │   └── SplitPane.jsx           # Resizable editor/preview
│   │   │
│   │   ├── docs/
│   │   │   ├── Sidebar.jsx             # Documentation navigation
│   │   │   ├── ContentRenderer.jsx     # Render markdown/content
│   │   │   ├── SearchBar.jsx           # Search documentation
│   │   │   ├── TableOfContents.jsx     # Page TOC
│   │   │   └── CodeExample.jsx         # Interactive code examples
│   │   │
│   │   ├── learning/
│   │   │   ├── TutorialCard.jsx
│   │   │   ├── VideoPlayer.jsx         # Embedded tutorials
│   │   │   ├── CourseOutline.jsx
│   │   │   └── ProgressTracker.jsx     # Client-side progress
│   │   │
│   │   ├── changelog/
│   │   │   ├── VersionCard.jsx
│   │   │   ├── FilterBar.jsx           # Filter by version/type
│   │   │   └── Timeline.jsx            # Visual timeline
│   │   │
│   │   └── contributions/
│   │       ├── ContributorCard.jsx
│   │       ├── ShowcaseGrid.jsx        # User-built sites
│   │       └── SubmissionForm.jsx      # Contact form for submissions
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Playground.jsx
│   │   ├── Documentation.jsx
│   │   ├── Learning.jsx
│   │   ├── Changelog.jsx
│   │   ├── Contributions.jsx
│   │   ├── Contact.jsx
│   │   └── NotFound.jsx
│   │
│   ├── context/
│   │   ├── ThemeContext.jsx            # Global theme state
│   │   ├── PlaygroundContext.jsx       # Playground state
│   │   └── DocsContext.jsx             # Documentation search/nav
│   │
│   ├── data/
│   │   ├── changelog.json              # Version history
│   │   ├── tutorials.json              # Learning content metadata
│   │   ├── contributors.json           # Contributor data
│   │   ├── showcases.json              # User submissions
│   │   ├── documentation/              # Markdown files
│   │   │   ├── getting-started.md
│   │   │   ├── themes.md
│   │   │   ├── utilities.md
│   │   │   ├── javascript.md
│   │   │   └── api-reference.md
│   │   └── playground-templates/       # Code examples
│   │       ├── basic.js
│   │       ├── landing-page.js
│   │       ├── portfolio.js
│   │       └── blog.js
│   │
│   ├── hooks/
│   │   ├── useLocalStorage.js          # Persist playground code
│   │   ├── useTheme.js                 # Theme management
│   │   ├── useCodeRunner.js            # Run code in playground
│   │   └── useSearch.js                # Documentation search
│   │
│   ├── utils/
│   │   ├── codeRunner.js               # Sandbox code execution
│   │   ├── markdownParser.js           # Parse markdown docs
│   │   ├── searchIndex.js              # Search indexing
│   │   └── analytics.js                # Client-side analytics
│   │
│   ├── styles/
│   │   └── custom.css                  # Additional custom styles
│   │
│   ├── App.jsx                         # Main app component
│   ├── main.jsx                        # Entry point
│   └── router.jsx                      # Route configuration
│
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

---

## 4. Pages & Features

### 4.1 Home Page (`/`)

**Purpose:** Landing page showcasing the package

**Sections:**
1. **Hero Section**
   - Animated typewriter effect (using package's typewriter)
   - CTA buttons: "Get Started" → Docs, "Try Playground" → Playground
   - Version badge, GitHub stars, npm downloads
   - Background with theme preview

2. **Features Grid**
   - 15 Professional Themes
   - 800+ Utility Classes
   - 50+ SVG Icons
   - 20+ JavaScript Utilities
   - Custom Values Support
   - VS Code Intellisense
   - Each feature with icon and description

3. **Live Theme Showcase**
   - Interactive theme switcher
   - Same component rendered in different themes
   - "Click to preview" functionality

4. **Quick Start Section**
   - Installation command (copy to clipboard)
   - 3-step getting started guide
   - Link to full documentation

5. **Code Example**
   - Before/After comparison
   - Syntax highlighted code
   - Live preview

6. **Statistics Section**
   - Package size (30.7 KB)
   - Number of themes, utilities, icons
   - GitHub stars, downloads
   - Animated counters

7. **Testimonials/Showcases** (optional)
   - Featured sites built with the package
   - Link to contributions page

8. **CTA Footer**
   - Newsletter signup (email stored in localStorage)
   - Social links
   - Quick links to docs, playground, GitHub

---

### 4.2 Playground Page (`/playground`)

**Purpose:** Interactive code editor to test the package live

**Features:**

1. **Split-Pane Layout**
   ```
   ┌─────────────────┬─────────────────┐
   │                 │                 │
   │   Code Editor   │  Live Preview   │
   │   (Monaco)      │   (iframe)      │
   │                 │                 │
   └─────────────────┴─────────────────┘
   ```

2. **Code Editor (Left Pane)**
   - Monaco Editor (VS Code-like)
   - HTML editing
   - Syntax highlighting
   - Auto-completion for utility classes
   - Line numbers
   - Error highlighting

3. **Live Preview (Right Pane)**
   - Real-time iframe preview
   - Auto-refresh on code change (debounced)
   - Responsive viewport selector (mobile, tablet, desktop)
   - Device frame visualization

4. **Toolbar**
   - Template selector dropdown (basic, landing, portfolio, etc.)
   - Theme selector (applies to preview)
   - Save to localStorage
   - Reset to default
   - Copy code button
   - Share button (generates URL with encoded code)
   - Download HTML file

5. **Template Library**
   - Basic starter
   - Landing page
   - Portfolio page
   - Blog layout
   - E-commerce card grid
   - Dashboard
   - Form examples
   - Animation examples

6. **Local Storage**
   - Auto-save code every 2 seconds
   - Restore on page load
   - "Unsaved changes" warning

7. **Console Output** (optional)
   - Show JavaScript errors
   - Console.log output from preview

**Technical Implementation:**
```javascript
// Playground code execution
const runCode = (htmlCode, theme) => {
  const fullHTML = `
    <!DOCTYPE html>
    <html lang="en" data-theme="${theme}">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <link rel="stylesheet" href="/path/to/utility.css">
    </head>
    <body>
      ${htmlCode}
      <script src="/path/to/hachiwa.js"></script>
    </body>
    </html>
  `;

  // Update iframe
  iframe.srcdoc = fullHTML;
};
```

---

### 4.3 Documentation Page (`/docs`)

**Purpose:** Comprehensive documentation browser

**Layout:**
```
┌──────────────┬────────────────────┬──────────┐
│   Sidebar    │   Main Content     │   TOC    │
│   (Nav)      │   (Scrollable)     │  (Right) │
├──────────────┼────────────────────┼──────────┤
│ • Getting    │ # Getting Started  │ On This  │
│   Started    │                    │ Page:    │
│ • Themes     │ Content here...    │ - Intro  │
│ • Utilities  │                    │ - Setup  │
│ • JavaScript │ [Code examples]    │ - Usage  │
│ • Icons      │                    │          │
│ • API        │                    │          │
└──────────────┴────────────────────┴──────────┘
```

**Features:**

1. **Sidebar Navigation**
   - Collapsible sections
   - Active page highlighting
   - Search bar at top
   - Version selector

2. **Main Content Area**
   - Markdown rendering
   - Syntax highlighted code blocks
   - Copy code buttons
   - Live code examples (editable)
   - Interactive demos
   - Video embeds
   - Image zoom
   - Anchor links for headings

3. **Table of Contents (Right)**
   - Auto-generated from headings
   - Scrollspy (highlights current section)
   - Smooth scroll to sections
   - Sticky positioning

4. **Search Functionality**
   - Client-side search (using MiniSearch or Lunr.js)
   - Fuzzy matching
   - Keyboard shortcuts (Cmd/Ctrl + K)
   - Search results modal with previews
   - Highlight matched terms

5. **Code Examples**
   - Tabbed interface (HTML, Preview, CSS)
   - Copy button
   - Edit in Playground button
   - Theme preview toggle

6. **Breadcrumbs**
   - Show navigation path
   - Clickable links

7. **Previous/Next Navigation**
   - Footer links to adjacent pages

**Documentation Structure:**
```
docs/
├── Getting Started
│   ├── Installation
│   ├── Quick Start
│   └── Project Structure
├── Themes
│   ├── Overview
│   ├── Using Themes
│   ├── Theme Reference
│   └── Custom Themes
├── Utilities
│   ├── Layout
│   ├── Typography
│   ├── Colors
│   ├── Spacing
│   ├── Borders
│   └── Custom Values
├── JavaScript
│   ├── Typewriter
│   ├── Theme Switcher
│   ├── Modals
│   ├── Accordions
│   └── All Features
├── Icons
│   ├── Using Icons
│   └── Icon Reference
└── API Reference
    ├── CSS Variables
    └── JavaScript API
```

---

### 4.4 Learning Page (`/learn`)

**Purpose:** Educational resources and tutorials

**Sections:**

1. **Hero**
   - "Master Web Foundation in Days"
   - Progress tracker (stored locally)

2. **Learning Paths**
   - Beginner Path
   - Intermediate Path
   - Advanced Path
   - Each with estimated time

3. **Tutorial Cards Grid**
   ```javascript
   {
     id: "tutorial-1",
     title: "Build Your First Landing Page",
     description: "Learn to create a beautiful landing page in 15 minutes",
     difficulty: "beginner",
     duration: "15 min",
     topics: ["themes", "utilities", "layout"],
     completed: false, // localStorage
     thumbnail: "/path/to/image.jpg"
   }
   ```

4. **Categories**
   - Getting Started
   - Themes & Styling
   - Layout Techniques
   - JavaScript Features
   - Best Practices
   - Real-World Projects

5. **Tutorial Content**
   - Step-by-step instructions
   - Embedded code playground
   - Video tutorials (YouTube embeds)
   - Downloadable starter files
   - Quiz/challenges (optional)

6. **Progress Tracking**
   - Client-side localStorage
   - Completed tutorials marked
   - Progress percentage
   - "Continue where you left off"

7. **Resources Section**
   - Cheat sheets (downloadable PDFs)
   - Video playlist
   - Community Discord/Forum link
   - Blog articles

---

### 4.5 Changelog Page (`/changelog`)

**Purpose:** Version history and release notes

**Features:**

1. **Timeline Layout**
   ```
   v1.0.0 (Current)  ●─────────────────────
                     │  Jan 4, 2026
                     │  • Initial release
                     │  • 15 themes
                     │  • 800+ utilities
                     │
   v0.9.0 (Beta)    ●─────────────────────
                     │  Dec 15, 2025
                     │  • Beta testing
                     │  • Bug fixes
   ```

2. **Version Cards**
   ```javascript
   {
     version: "1.0.0",
     date: "2026-01-04",
     type: "major", // major, minor, patch
     status: "current", // current, beta, deprecated
     changes: {
       features: [
         "15 professional themes",
         "800+ CSS utility classes"
       ],
       improvements: [
         "Better performance",
         "Smaller bundle size"
       ],
       bugFixes: [
         "Fixed theme switching bug",
         "Resolved mobile menu issue"
       ],
       breaking: [
         "Removed deprecated utilities"
       ]
     },
     downloadUrl: "https://github.com/...",
     npmUrl: "https://www.npmjs.com/..."
   }
   ```

3. **Filter Bar**
   - Filter by: All, Major, Minor, Patch
   - Search versions
   - Date range selector

4. **Comparison Tool**
   - Compare two versions
   - Highlight differences
   - Migration guide

5. **Subscribe to Updates**
   - Email input (localStorage)
   - RSS feed link

---

### 4.6 Contributions Page (`/contributions`)

**Purpose:** Showcase community projects and contributors

**Sections:**

1. **Hero**
   - "Built by the Community"
   - CTA: "Submit Your Project"

2. **Featured Showcases Grid**
   ```javascript
   {
     id: "showcase-1",
     title: "Portfolio Website",
     author: "John Doe",
     authorGithub: "johndoe",
     url: "https://example.com",
     screenshot: "/path/to/screenshot.jpg",
     description: "A modern portfolio using the gaming theme",
     themes: ["gaming"],
     tags: ["portfolio", "animation", "dark-mode"],
     submittedDate: "2026-01-01",
     featured: true
   }
   ```

3. **Categories**
   - Portfolios
   - Landing Pages
   - E-commerce
   - Blogs
   - Dashboards
   - Creative

4. **Filters**
   - By theme used
   - By category
   - By date
   - Search

5. **Contributors Section**
   - GitHub contributors (via API or static data)
   - Top contributors
   - Contribution types (code, docs, design)
   - "Become a Contributor" CTA

6. **Submission Form** (Modal)
   - Project URL
   - Screenshot upload (or URL)
   - Description
   - Author name
   - GitHub/Social links
   - Themes/Features used
   - Submit button (stores in localStorage, shows "Pending Review" message)
   - Note: "Submissions will be reviewed and added manually"

7. **Hall of Fame**
   - Most popular projects (by likes - localStorage)
   - Featured contributors
   - Monthly highlights

---

### 4.7 Contact Page (`/contact`)

**Purpose:** Get in touch and support

**Sections:**

1. **Contact Options**
   - Email: hachiwastudios@gmail.com (click to copy)
   - GitHub: Link to repo issues
   - Website: https://hachiwastudios.netlify.app/
   - Future: Contact form

2. **Support Channels**
   - Bug Reports → GitHub Issues
   - Feature Requests → GitHub Discussions
   - General Questions → Email
   - Community Chat → Discord (if available)

3. **FAQ Section**
   - Common questions with accordions
   - Search functionality

4. **Social Links**
   - GitHub
   - Twitter
   - LinkedIn
   - YouTube (if you create tutorials)

5. **Newsletter Signup**
   - Email input
   - Store in localStorage
   - "Thank you" message

---

## 5. Component Architecture

### 5.1 Common Components

**Header Component**
```jsx
// src/components/common/Header.jsx
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ThemeSwitcher from './ThemeSwitcher';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/docs', label: 'Docs' },
    { to: '/playground', label: 'Playground' },
    { to: '/learn', label: 'Learn' },
    { to: '/changelog', label: 'Changelog' },
    { to: '/contributions', label: 'Showcase' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <header className="bg-surface border-b border-subtle sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img src="/logo.svg" alt="Hachi wa Studios" className="w-8 h-8" />
          <span className="text-xl font-bold text-primary-500">
            Web Foundation
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-medium transition-colors ${
                location.pathname === link.to
                  ? 'text-primary-500'
                  : 'text-secondary hover:text-primary'
              }`}
            >
              {link.label}
            </Link>
          ))}

          <ThemeSwitcher />

          <a
            href="https://github.com/hachiwastudios/web-foundation"
            target="_blank"
            className="btn btn-sm btn-primary"
          >
            GitHub
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          data-hamburger
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {/* Hamburger icon */}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-surface-secondary" data-mobile-menu>
          {/* Mobile nav links */}
        </div>
      )}
    </header>
  );
}
```

**ThemeSwitcher Component**
```jsx
// src/components/common/ThemeSwitcher.jsx
import { useTheme } from '../../hooks/useTheme';

export default function ThemeSwitcher() {
  const { theme, setTheme, themes } = useTheme();

  return (
    <select
      value={theme}
      onChange={(e) => setTheme(e.target.value)}
      className="p-2 border rounded text-sm bg-surface"
      data-theme-switcher
    >
      {themes.map(t => (
        <option key={t.value} value={t.value}>
          {t.label}
        </option>
      ))}
    </select>
  );
}
```

**CodeBlock Component**
```jsx
// src/components/common/CodeBlock.jsx
import { useState } from 'react';
import Prism from 'prismjs';
import 'prismjs/themes/prism-tomorrow.css';

export default function CodeBlock({ code, language = 'html', editable = false }) {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const highlightedCode = Prism.highlight(
    code,
    Prism.languages[language],
    language
  );

  return (
    <div className="relative code-block">
      <div className="flex items-center justify-between bg-surface-secondary px-4 py-2 border-b border-subtle">
        <span className="text-xs text-secondary">{language}</span>
        <button
          onClick={copyCode}
          className="text-xs btn btn-sm"
        >
          {copied ? '✓ Copied' : 'Copy'}
        </button>
      </div>

      <pre className="p-4 overflow-x-auto bg-gray-900 text-white">
        <code
          dangerouslySetInnerHTML={{ __html: highlightedCode }}
          className={`language-${language}`}
        />
      </pre>
    </div>
  );
}
```

---

### 5.2 Page-Specific Components

**Playground Editor**
```jsx
// src/components/playground/Editor.jsx
import { Editor as MonacoEditor } from '@monaco-editor/react';

export default function Editor({ value, onChange, language = 'html' }) {
  return (
    <MonacoEditor
      height="100%"
      language={language}
      value={value}
      onChange={onChange}
      theme="vs-dark"
      options={{
        minimap: { enabled: false },
        fontSize: 14,
        lineNumbers: 'on',
        formatOnPaste: true,
        formatOnType: true,
      }}
    />
  );
}
```

**Playground Preview**
```jsx
// src/components/playground/Preview.jsx
import { useEffect, useRef } from 'react';

export default function Preview({ code, theme }) {
  const iframeRef = useRef(null);

  useEffect(() => {
    if (!iframeRef.current) return;

    const fullHTML = `
      <!DOCTYPE html>
      <html lang="en" data-theme="${theme}">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <link rel="stylesheet" href="/assets/css/utility.css">
      </head>
      <body class="bg-body text-primary">
        ${code}
        <script src="/assets/js/hachiwa.js"></script>
      </body>
      </html>
    `;

    iframeRef.current.srcdoc = fullHTML;
  }, [code, theme]);

  return (
    <iframe
      ref={iframeRef}
      className="w-full h-full border-0"
      title="Preview"
      sandbox="allow-scripts"
    />
  );
}
```

---

## 6. Integration Strategy

### 6.1 Integrating @hachiwastudios/web-foundation with React + Vite

**Option 1: Copy Package Files (Recommended)**
```bash
# After creating Vite project
npm create vite@latest hachiwastudios-website -- --template react
cd hachiwastudios-website

# Copy your package files
cp -r node_modules/@hachiwastudios/web-foundation/template/assets public/assets
```

**Option 2: Import in main.jsx**
```javascript
// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Import your package CSS
import '@hachiwastudios/web-foundation/template/assets/css/utility.css';

// Import your package JS (if needed)
// Note: Some features may need adaptation for React
import '@hachiwastudios/web-foundation/template/assets/js/hachiwa.js';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

**index.html Setup**
```html
<!DOCTYPE html>
<html lang="en" data-theme="default">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/logo.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Hachi wa Studios - Web Foundation</title>
    <meta name="description" content="Professional HTML + CSS + JavaScript starter for rapid web development">
  </head>
  <body class="bg-body text-primary">
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

**vite.config.js**
```javascript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
  publicDir: 'public',
});
```

---

### 6.2 Theme Management with React

**ThemeContext**
```jsx
// src/context/ThemeContext.jsx
import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

const themes = [
  { value: 'default', label: 'Default' },
  { value: 'dark', label: 'Dark' },
  { value: 'gaming', label: 'Gaming' },
  { value: 'tech', label: 'Tech' },
  { value: 'pastel', label: 'Pastel' },
  { value: 'ocean', label: 'Ocean' },
  { value: 'retro', label: 'Retro' },
  // ... all 15 themes
];

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    return localStorage.getItem('hachiwa-theme') || 'default';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('hachiwa-theme', theme);
  }, [theme]);

  const setTheme = (newTheme) => {
    setThemeState(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};
```

**Usage in App.jsx**
```jsx
// src/App.jsx
import { ThemeProvider } from './context/ThemeContext';
import Router from './router';

function App() {
  return (
    <ThemeProvider>
      <Router />
    </ThemeProvider>
  );
}

export default App;
```

---

## 7. Routing & Navigation

**Router Setup**
```jsx
// src/router.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Playground from './pages/Playground';
import Documentation from './pages/Documentation';
import Learning from './pages/Learning';
import Changelog from './pages/Changelog';
import Contributions from './pages/Contributions';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="playground" element={<Playground />} />
          <Route path="docs/*" element={<Documentation />} />
          <Route path="learn" element={<Learning />} />
          <Route path="changelog" element={<Changelog />} />
          <Route path="contributions" element={<Contributions />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
```

**Layout Component**
```jsx
// src/components/Layout.jsx
import { Outlet } from 'react-router-dom';
import Header from './common/Header';
import Footer from './common/Footer';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
```

---

## 8. Playground Implementation

### 8.1 State Management

**PlaygroundContext**
```jsx
// src/context/PlaygroundContext.jsx
import { createContext, useContext, useState, useEffect } from 'react';
import { basicTemplate } from '../data/playground-templates/basic';

const PlaygroundContext = createContext();

export function PlaygroundProvider({ children }) {
  const [code, setCode] = useState(() => {
    return localStorage.getItem('playground-code') || basicTemplate;
  });

  const [theme, setTheme] = useState('default');
  const [viewportSize, setViewportSize] = useState('desktop'); // mobile, tablet, desktop

  useEffect(() => {
    const timer = setTimeout(() => {
      localStorage.setItem('playground-code', code);
    }, 2000);

    return () => clearTimeout(timer);
  }, [code]);

  const resetCode = () => {
    setCode(basicTemplate);
  };

  const loadTemplate = (template) => {
    setCode(template);
  };

  return (
    <PlaygroundContext.Provider value={{
      code,
      setCode,
      theme,
      setTheme,
      viewportSize,
      setViewportSize,
      resetCode,
      loadTemplate
    }}>
      {children}
    </PlaygroundContext.Provider>
  );
}

export const usePlayground = () => useContext(PlaygroundContext);
```

### 8.2 Playground Page Structure

```jsx
// src/pages/Playground.jsx
import { useState } from 'react';
import { PlaygroundProvider } from '../context/PlaygroundContext';
import Editor from '../components/playground/Editor';
import Preview from '../components/playground/Preview';
import Toolbar from '../components/playground/Toolbar';
import TemplateSelector from '../components/playground/TemplateSelector';

export default function Playground() {
  return (
    <PlaygroundProvider>
      <div className="h-screen flex flex-col">
        <Toolbar />
        <div className="flex-1 flex">
          <div className="w-1/2 border-r border-subtle">
            <Editor />
          </div>
          <div className="w-1/2">
            <Preview />
          </div>
        </div>
      </div>
    </PlaygroundProvider>
  );
}
```

### 8.3 Template Examples

```javascript
// src/data/playground-templates/basic.js
export const basicTemplate = `<div class="container mx-auto px-4 py-20 text-center">
  <h1 class="text-5xl font-bold mb-4"
      data-typewriter="Hello, World!"
      data-typewriter-cursor="true">
  </h1>

  <p class="text-lg text-secondary mb-8">
    Start editing to see changes!
  </p>

  <button class="btn btn-primary btn-lg">
    Get Started
  </button>
</div>`;

// src/data/playground-templates/landing-page.js
export const landingPageTemplate = `<section class="container mx-auto px-4 py-20">
  <!-- Hero Section -->
  <div class="text-center mb-20">
    <h1 class="text-6xl font-bold mb-6">
      Build Faster. Ship Better.
    </h1>
    <p class="text-xl text-secondary max-w-2xl mx-auto mb-8">
      Professional utility CSS framework with 15 themes and 800+ classes
    </p>
    <div class="flex gap-4 justify-center">
      <button class="btn btn-primary btn-lg">Get Started</button>
      <button class="btn btn-outline btn-lg">View Docs</button>
    </div>
  </div>

  <!-- Features Grid -->
  <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
    <div class="card p-6" data-scroll-animate="fade-up">
      <h3 class="text-xl font-semibold mb-2">15 Themes</h3>
      <p class="text-secondary">Switch instantly between color palettes</p>
    </div>

    <div class="card p-6" data-scroll-animate="fade-up" data-scroll-delay="100">
      <h3 class="text-xl font-semibold mb-2">800+ Utilities</h3>
      <p class="text-secondary">Build layouts without writing CSS</p>
    </div>

    <div class="card p-6" data-scroll-animate="fade-up" data-scroll-delay="200">
      <h3 class="text-xl font-semibold mb-2">50+ Icons</h3>
      <p class="text-secondary">Beautiful SVG icon system</p>
    </div>
  </div>
</section>`;
```

### 8.4 Share Functionality

```javascript
// src/utils/shareCode.js
export const encodeCode = (code) => {
  return btoa(encodeURIComponent(code));
};

export const decodeCode = (encoded) => {
  try {
    return decodeURIComponent(atob(encoded));
  } catch {
    return null;
  }
};

// In Toolbar component
const shareCode = () => {
  const encoded = encodeCode(code);
  const url = `${window.location.origin}/playground?code=${encoded}`;
  navigator.clipboard.writeText(url);
  alert('Share link copied to clipboard!');
};

// In Playground page - load from URL
useEffect(() => {
  const params = new URLSearchParams(window.location.search);
  const encodedCode = params.get('code');
  if (encodedCode) {
    const decoded = decodeCode(encodedCode);
    if (decoded) setCode(decoded);
  }
}, []);
```

---

## 9. Responsive Design

### 9.1 Breakpoints
Use the package's built-in responsive utilities:
- Mobile: `< 768px`
- Tablet: `768px - 1024px`
- Desktop: `> 1024px`

### 9.2 Mobile-First Approach
```jsx
// All components should work mobile-first
<div className="
  flex flex-col          /* Mobile */
  md:flex-row           /* Tablet+ */
  gap-4                 /* Mobile */
  md:gap-8              /* Tablet+ */
">
```

### 9.3 Hamburger Menu
Use the package's built-in hamburger menu for mobile navigation

---

## 10. Deployment Strategy

### 10.1 Build Configuration

**package.json scripts**
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "eslint src --ext js,jsx"
  }
}
```

### 10.2 Deployment Options

**Option 1: Netlify (Recommended)**
```toml
# netlify.toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

**Option 2: Vercel**
```json
// vercel.json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/" }
  ]
}
```

**Option 3: GitHub Pages**
```javascript
// vite.config.js
export default defineConfig({
  base: '/web-foundation/', // repo name
  // ... other config
});
```

### 10.3 Environment Variables
```env
# .env
VITE_APP_VERSION=1.0.0
VITE_GITHUB_REPO=hachiwastudios/web-foundation
VITE_NPM_PACKAGE=@hachiwastudios/web-foundation
```

### 10.4 SEO Optimization

**React Helmet**
```jsx
import { Helmet } from 'react-helmet-async';

function Home() {
  return (
    <>
      <Helmet>
        <title>Hachi wa Studios - Web Foundation</title>
        <meta name="description" content="Professional HTML + CSS + JavaScript starter for rapid web development" />
        <meta property="og:title" content="Hachi wa Studios - Web Foundation" />
        <meta property="og:image" content="/og-image.png" />
      </Helmet>
      {/* Page content */}
    </>
  );
}
```

---

## 11. Development Phases

### Phase 1: Setup & Core (Week 1)
- [ ] Initialize Vite + React project
- [ ] Install dependencies
- [ ] Integrate @hachiwastudios/web-foundation package
- [ ] Setup routing
- [ ] Create ThemeContext
- [ ] Build Header/Footer components
- [ ] Create Layout component

### Phase 2: Home Page (Week 1)
- [ ] Hero section with typewriter
- [ ] Features grid
- [ ] Theme showcase
- [ ] Quick start section
- [ ] Code examples
- [ ] Statistics section
- [ ] CTA footer

### Phase 3: Playground (Week 2)
- [ ] Setup Monaco/CodeMirror editor
- [ ] Implement preview iframe
- [ ] Create split-pane layout
- [ ] Build toolbar with controls
- [ ] Add template selector
- [ ] Implement localStorage save/load
- [ ] Add share functionality
- [ ] Create template library (5-10 examples)

### Phase 4: Documentation (Week 2-3)
- [ ] Build sidebar navigation
- [ ] Create markdown renderer
- [ ] Implement search functionality
- [ ] Add table of contents
- [ ] Create code example components
- [ ] Setup documentation structure
- [ ] Add breadcrumbs and prev/next navigation
- [ ] Wait for user to provide documentation content

### Phase 5: Learning Page (Week 3)
- [ ] Create tutorial card components
- [ ] Build learning paths
- [ ] Setup progress tracking
- [ ] Create tutorial content structure
- [ ] Add video embeds
- [ ] Implement filters and categories

### Phase 6: Changelog (Week 3)
- [ ] Design timeline layout
- [ ] Create version cards
- [ ] Build filter functionality
- [ ] Add changelog data
- [ ] Implement version comparison

### Phase 7: Contributions (Week 4)
- [ ] Build showcase grid
- [ ] Create submission form
- [ ] Add filtering and search
- [ ] Design contributor cards
- [ ] Setup showcase data structure
- [ ] Implement likes/favorites (localStorage)

### Phase 8: Contact & Final (Week 4)
- [ ] Create contact page
- [ ] Add FAQ section
- [ ] Build 404 page
- [ ] SEO optimization
- [ ] Performance optimization
- [ ] Cross-browser testing
- [ ] Mobile responsiveness testing
- [ ] Deploy to production

### Phase 9: Polish (Week 5)
- [ ] Add loading states
- [ ] Improve accessibility (ARIA labels)
- [ ] Add animations/transitions
- [ ] Optimize images
- [ ] Setup analytics (Google Analytics or Plausible)
- [ ] Create sitemap.xml
- [ ] Add robots.txt
- [ ] Final testing

---

## 12. Additional Features (Optional)

### 12.1 Newsletter Integration
```jsx
// Store email in localStorage for now
const [email, setEmail] = useState('');

const subscribe = () => {
  localStorage.setItem('newsletter-email', email);
  alert('Thanks for subscribing! (Email stored locally)');
};
```

### 12.2 Analytics
```javascript
// Google Analytics or Plausible
// Track page views, playground usage, downloads
```

### 12.3 Dark Mode Toggle
```javascript
// In addition to theme switcher, add light/dark preference
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
```

### 12.4 Keyboard Shortcuts
```javascript
// Cmd/Ctrl + K for search
// Cmd/Ctrl + S for save in playground
document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault();
    openSearch();
  }
});
```

---

## 13. Performance Optimization

### 13.1 Code Splitting
```javascript
// Lazy load pages
const Playground = lazy(() => import('./pages/Playground'));
const Documentation = lazy(() => import('./pages/Documentation'));

// Use Suspense
<Suspense fallback={<Loading />}>
  <Playground />
</Suspense>
```

### 13.2 Image Optimization
- Use WebP format with fallbacks
- Lazy load images
- Optimize SVGs
- Use appropriate sizes

### 13.3 Bundle Size
- Tree shaking
- Remove unused code
- Minimize dependencies
- Use production builds

---

## 14. Testing Strategy

### 14.1 Manual Testing Checklist
- [ ] All routes work correctly
- [ ] Theme switching works across all pages
- [ ] Playground saves and loads code
- [ ] Responsive design on mobile/tablet/desktop
- [ ] Cross-browser testing (Chrome, Firefox, Safari, Edge)
- [ ] Accessibility testing
- [ ] Performance testing (Lighthouse)

### 14.2 User Testing
- [ ] Get feedback from 3-5 users
- [ ] Test playground with different templates
- [ ] Verify documentation is clear
- [ ] Check mobile UX

---

## 15. Launch Checklist

- [ ] All pages completed and tested
- [ ] Documentation content added
- [ ] Changelog populated
- [ ] Contact information verified
- [ ] Analytics setup
- [ ] SEO meta tags on all pages
- [ ] Social media preview images
- [ ] 404 page configured
- [ ] Domain configured (if custom domain)
- [ ] SSL certificate active
- [ ] Performance score > 90 (Lighthouse)
- [ ] Accessibility score > 90
- [ ] Cross-browser compatibility verified

---

## 16. Post-Launch Tasks

- [ ] Announce on social media
- [ ] Submit to CSS/JS directories
- [ ] Post on Reddit (r/webdev, r/javascript)
- [ ] Share on Twitter/X
- [ ] Add to Product Hunt (optional)
- [ ] Create introductory video
- [ ] Write blog post about the package
- [ ] Monitor analytics and user feedback
- [ ] Plan future updates

---

## Summary

This plan outlines a complete, production-ready website for your @hachiwastudios/web-foundation package. The website will be:

- **Frontend-only** (no backend required)
- **Built with React + Vite** (modern, fast)
- **Showcases your package** (live demos, playground)
- **Educational** (docs, tutorials, examples)
- **Community-focused** (contributions, changelog)
- **Mobile-responsive** (works on all devices)
- **SEO-optimized** (discoverable)
- **Fast** (< 3s load time)

**Estimated Timeline:** 4-5 weeks for full implementation
**Team Size:** 1-2 developers
**Total Pages:** 7 main pages + components
**Deployment:** Netlify/Vercel (free tier)

Start with Phase 1 (Setup & Core), then move through each phase systematically. The playground and documentation pages will be the most complex, but following this plan will ensure a smooth development process.

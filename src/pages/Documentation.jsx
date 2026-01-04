import { Helmet } from 'react-helmet-async';
import { useState, useEffect } from 'react';
import { Book, Code, Palette, Zap, Image as ImageIcon, Copy, Check } from 'lucide-react';
import ProjectStatus from '../components/common/ProjectStatus';

export default function Documentation() {
  const [copiedId, setCopiedId] = useState(null);

  const copyCode = (code, id) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const sections = [
    { id: 'getting-started', title: 'Getting Started', icon: Book, topics: ['Installation', 'Quick Start', 'Project Structure'] },
    { id: 'themes', title: 'Themes', icon: Palette, topics: ['Overview', 'Using Themes', 'All 15 Themes', 'Theme Colors'] },
    { id: 'utilities', title: 'Utilities', icon: Code, topics: ['Typography', 'Spacing', 'Layout', 'Colors', 'Borders', 'Custom Values'] },
    { id: 'javascript', title: 'JavaScript', icon: Zap, topics: ['Typewriter', 'Scroll Animations', 'Modals', 'Accordions', 'More Features'] },
    { id: 'icons', title: 'Icons', icon: ImageIcon, topics: ['Using Icons', 'Icon Sizes'] },
  ];

  // Smooth scroll with offset for fixed header
  useEffect(() => {
    const handleClick = (e) => {
      const target = e.target.closest('a[href^="#"]');
      if (target) {
        e.preventDefault();
        const id = target.getAttribute('href').substring(1);
        const element = document.getElementById(id);
        if (element) {
          const headerOffset = 90;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  const CodeBlock = ({ code, id }) => (
    <div style={{ position: 'relative', marginBottom: '1rem' }}>
      <pre style={{
        background: '#1e1e1e',
        color: '#d4d4d4',
        padding: '1.5rem',
        borderRadius: '8px',
        fontFamily: 'monospace',
        fontSize: '0.875rem',
        overflow: 'auto',
        margin: 0
      }}>
        <code>{code}</code>
      </pre>
      <button
        onClick={() => copyCode(code, id)}
        style={{
          position: 'absolute',
          top: '0.75rem',
          right: '0.75rem',
          padding: '0.5rem',
          background: copiedId === id ? 'var(--primary-500, #0066cc)' : 'rgba(255,255,255,0.1)',
          border: 'none',
          borderRadius: '6px',
          color: 'white',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontSize: '0.75rem',
          fontWeight: 600,
          transition: 'all 0.2s'
        }}
      >
        {copiedId === id ? (
          <>
            <Check size={14} />
            Copied!
          </>
        ) : (
          <>
            <Copy size={14} />
            Copy
          </>
        )}
      </button>
    </div>
  );

  return (
    <>
      <Helmet>
        <title>Documentation - Web Foundation</title>
        <meta name="description" content="Complete documentation for Hachi wa Studios Web Foundation" />
      </Helmet>

      <div style={{ display: 'flex', minHeight: 'calc(100vh - 73px)' }}>
        {/* Sidebar */}
        <aside style={{
          width: '280px',
          background: 'var(--bg-surface, #fff)',
          borderRight: '1px solid var(--border-subtle, #e5e5e5)',
          padding: '2rem 1.5rem',
          position: 'sticky',
          top: '73px',
          height: 'calc(100vh - 73px)',
          overflowY: 'auto',
          display: 'none',
        }} className="doc-sidebar">
          <h3 style={{ fontWeight: 700, marginBottom: '1.5rem', fontSize: '1.125rem' }}>Documentation</h3>
          {sections.map(section => {
            const Icon = section.icon;
            return (
              <div key={section.id} style={{ marginBottom: '1.5rem' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  marginBottom: '0.75rem',
                  color: 'var(--primary-500, #0066cc)',
                  fontWeight: 600,
                  fontSize: '0.875rem',
                }}>
                  <Icon size={16} />
                  <span>{section.title}</span>
                </div>
                <ul style={{ listStyle: 'none', padding: 0, marginLeft: '1.5rem' }}>
                  {section.topics.map((topic) => {
                    const topicId = topic.toLowerCase().replace(/\s+/g, '-');
                    return (
                      <li key={topic} style={{ marginBottom: '0.5rem' }}>
                        <a
                          href={`#${topicId}`}
                          style={{
                            color: 'var(--text-secondary, #666)',
                            textDecoration: 'none',
                            fontSize: '0.875rem',
                            display: 'block',
                            padding: '0.25rem 0',
                            transition: 'color 0.2s',
                          }}
                          onMouseEnter={(e) => e.target.style.color = 'var(--primary-500, #0066cc)'}
                          onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary, #666)'}
                        >
                          {topic}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </aside>

        {/* Main Content */}
        <main style={{ flex: 1, padding: '3rem 2rem', maxWidth: '900px', margin: '0 auto' }}>
          <div>
            <h1 style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '1rem' }}>Documentation</h1>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary, #666)', marginBottom: '2rem' }}>
              Complete reference for Web Foundation's 800+ utilities, 15 themes, and 20+ JavaScript features
            </p>

            {/* Project Status */}
            <ProjectStatus />

            {/* Getting Started */}
            <section id="getting-started" style={{ marginBottom: '4rem', scrollMarginTop: '90px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
                <Book size={28} color="var(--primary-500, #0066cc)" />
                <h2 style={{ fontSize: '2rem', fontWeight: 700, margin: 0 }}>Getting Started</h2>
              </div>

              <div style={{
                background: 'var(--bg-surface, #fff)',
                border: '1px solid var(--border-subtle, #e5e5e5)',
                borderRadius: '12px',
                padding: '2rem',
                marginBottom: '2rem',
              }}>
                <h3 id="installation" style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem', scrollMarginTop: '90px' }}>
                  Installation
                </h3>
                <p style={{ marginBottom: '1rem', color: 'var(--text-secondary, #666)' }}>
                  Three ways to get started:
                </p>

                <h4 style={{ fontWeight: 600, marginTop: '1.5rem', marginBottom: '0.75rem' }}>Method 1: NPX (Recommended)</h4>
                <CodeBlock code="npx @hachiwastudios/web-foundation my-project" id="install-npx" />
                <p style={{ color: 'var(--text-secondary, #666)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
                  Creates a complete project folder with all files ready to go.
                </p>

                <h4 style={{ fontWeight: 600, marginBottom: '0.75rem' }}>Method 2: NPM Install</h4>
                <CodeBlock code="npm install @hachiwastudios/web-foundation" id="install-npm" />
                <p style={{ color: 'var(--text-secondary, #666)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
                  Add to an existing project as a dependency.
                </p>

                <h4 style={{ fontWeight: 600, marginBottom: '0.75rem' }}>Method 3: CDN</h4>
                <CodeBlock code={`<link rel="stylesheet" href="https://unpkg.com/@hachiwastudios/web-foundation@1.0.0/template/assets/css/utility.css">
<script src="https://unpkg.com/@hachiwastudios/web-foundation@1.0.0/template/assets/js/hachiwa.js"></script>`} id="install-cdn" />
                <p style={{ color: 'var(--text-secondary, #666)', fontSize: '0.875rem' }}>
                  No installation needed - perfect for quick prototyping.
                </p>
              </div>

              <div style={{
                background: 'var(--bg-surface, #fff)',
                border: '1px solid var(--border-subtle, #e5e5e5)',
                borderRadius: '12px',
                padding: '2rem',
                marginBottom: '2rem',
              }}>
                <h3 id="quick-start" style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem', scrollMarginTop: '90px' }}>
                  Quick Start
                </h3>
                <ol style={{ paddingLeft: '1.5rem', color: 'var(--text-secondary, #666)' }}>
                  <li style={{ marginBottom: '0.75rem' }}>Run the NPX command above</li>
                  <li style={{ marginBottom: '0.75rem' }}>
                    Navigate to your project: <code style={{ background: 'var(--bg-surface-secondary, #f1f1f1)', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>cd my-project</code>
                  </li>
                  <li style={{ marginBottom: '0.75rem' }}>
                    Open <code style={{ background: 'var(--bg-surface-secondary, #f1f1f1)', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>components/index.html</code> in your browser
                  </li>
                  <li>Start editing and building!</li>
                </ol>
              </div>

              <div style={{
                background: 'var(--bg-surface, #fff)',
                border: '1px solid var(--border-subtle, #e5e5e5)',
                borderRadius: '12px',
                padding: '2rem',
              }}>
                <h3 id="project-structure" style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem', scrollMarginTop: '90px' }}>
                  Project Structure
                </h3>
                <CodeBlock code={`my-project/
├── assets/
│   ├── css/
│   │   └── utility.css    # All themes + 800+ utilities
│   ├── js/
│   │   └── hachiwa.js     # 20+ JavaScript features
│   ├── icons.svg          # 50+ SVG icon sprites
│   └── images/            # Your images
├── components/
│   └── index.html         # Main HTML file
└── README.md`} id="structure" />
              </div>
            </section>

            {/* Themes */}
            <section id="themes" style={{ marginBottom: '4rem', scrollMarginTop: '90px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
                <Palette size={28} color="var(--primary-500, #0066cc)" />
                <h2 style={{ fontSize: '2rem', fontWeight: 700, margin: 0 }}>Themes</h2>
              </div>

              <div style={{
                background: 'var(--bg-surface, #fff)',
                border: '1px solid var(--border-subtle, #e5e5e5)',
                borderRadius: '12px',
                padding: '2rem',
                marginBottom: '2rem',
              }}>
                <h3 id="overview" style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem', scrollMarginTop: '90px' }}>
                  Overview
                </h3>
                <p style={{ marginBottom: '1rem', color: 'var(--text-secondary, #666)' }}>
                  Web Foundation includes 15 professionally designed themes. Each theme provides a complete color palette that automatically styles all semantic color classes.
                </p>
              </div>

              <div style={{
                background: 'var(--bg-surface, #fff)',
                border: '1px solid var(--border-subtle, #e5e5e5)',
                borderRadius: '12px',
                padding: '2rem',
                marginBottom: '2rem',
              }}>
                <h3 id="using-themes" style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem', scrollMarginTop: '90px' }}>
                  Using Themes
                </h3>
                <p style={{ marginBottom: '1rem', color: 'var(--text-secondary, #666)' }}>
                  Add a theme to your HTML tag:
                </p>
                <CodeBlock code={`<html lang="en" data-theme="dark">
  <!-- Your content here -->
</html>`} id="theme-html" />

                <h4 style={{ fontWeight: 600, marginTop: '1.5rem', marginBottom: '0.75rem' }}>Dynamic Theme Switching</h4>
                <CodeBlock code={`<select data-theme-switcher>
  <option value="default">Light</option>
  <option value="dark">Dark</option>
  <option value="gaming">Gaming</option>
  <option value="portfolio">Portfolio</option>
</select>

<!-- Or with JavaScript -->
<script>
document.documentElement.setAttribute('data-theme', 'dark');
localStorage.setItem('theme', 'dark');
</script>`} id="theme-switcher" />
              </div>

              <div style={{
                background: 'var(--bg-surface, #fff)',
                border: '1px solid var(--border-subtle, #e5e5e5)',
                borderRadius: '12px',
                padding: '2rem',
                marginBottom: '2rem',
              }}>
                <h3 id="all-15-themes" style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem', scrollMarginTop: '90px' }}>
                  All 15 Themes
                </h3>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
                  gap: '0.75rem',
                  marginBottom: '1.5rem'
                }}>
                  {['default', 'dark', 'portfolio', 'girly', 'gaming', 'hacker', 'corporate', 'nature', 'creative', 'minimal', 'sunset', 'tech', 'pastel', 'ocean', 'retro'].map(theme => (
                    <div
                      key={theme}
                      style={{
                        padding: '1rem',
                        border: '1px solid var(--border-subtle, #e5e5e5)',
                        borderRadius: '8px',
                        textAlign: 'center',
                        textTransform: 'capitalize',
                        fontSize: '0.875rem',
                        fontWeight: 500,
                      }}
                    >
                      {theme}
                    </div>
                  ))}
                </div>
              </div>

              <div style={{
                background: 'var(--bg-surface, #fff)',
                border: '1px solid var(--border-subtle, #e5e5e5)',
                borderRadius: '12px',
                padding: '2rem',
              }}>
                <h3 id="theme-colors" style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem', scrollMarginTop: '90px' }}>
                  Theme Colors
                </h3>
                <p style={{ marginBottom: '1rem', color: 'var(--text-secondary, #666)' }}>
                  Every theme provides semantic color variables that work across all utilities:
                </p>
                <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-secondary, #666)', lineHeight: 1.8 }}>
                  <li><strong>Primary:</strong> --primary-500 (main brand color)</li>
                  <li><strong>Accent:</strong> --accent-500 (secondary brand color)</li>
                  <li><strong>Text:</strong> --text-primary, --text-secondary, --text-tertiary</li>
                  <li><strong>Background:</strong> --bg-body, --bg-surface, --bg-surface-secondary</li>
                  <li><strong>Borders:</strong> --border-subtle, --border-default, --border-strong</li>
                  <li><strong>Status:</strong> --success-500, --warning-500, --error-500, --info-500</li>
                </ul>
              </div>
            </section>

            {/* Utilities */}
            <section id="utilities" style={{ marginBottom: '4rem', scrollMarginTop: '90px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
                <Code size={28} color="var(--primary-500, #0066cc)" />
                <h2 style={{ fontSize: '2rem', fontWeight: 700, margin: 0 }}>CSS Utilities</h2>
              </div>

              <div style={{
                background: 'var(--bg-surface, #fff)',
                border: '1px solid var(--border-subtle, #e5e5e5)',
                borderRadius: '12px',
                padding: '2rem',
                marginBottom: '2rem',
              }}>
                <h3 id="typography" style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem', scrollMarginTop: '90px' }}>
                  Typography
                </h3>
                <p style={{ marginBottom: '1rem', color: 'var(--text-secondary, #666)' }}>
                  Comprehensive typography utilities for text sizing, weight, alignment, and more.
                </p>
                <CodeBlock code={`<!-- Font Sizes -->
<p class="text-xs">Extra small text</p>
<p class="text-sm">Small text</p>
<p class="text-base">Base text (1rem)</p>
<p class="text-lg">Large text</p>
<p class="text-xl">Extra large</p>
<p class="text-2xl">2XL</p>
<p class="text-3xl">3XL</p>
<p class="text-4xl">4XL</p>
<p class="text-5xl">5XL</p>
<p class="text-6xl">6XL</p>

<!-- Font Weights -->
<p class="font-thin">Thin (100)</p>
<p class="font-extralight">Extra Light (200)</p>
<p class="font-light">Light (300)</p>
<p class="font-normal">Normal (400)</p>
<p class="font-medium">Medium (500)</p>
<p class="font-semibold">Semi Bold (600)</p>
<p class="font-bold">Bold (700)</p>
<p class="font-extrabold">Extra Bold (800)</p>
<p class="font-black">Black (900)</p>

<!-- Text Alignment -->
<p class="text-left">Left aligned</p>
<p class="text-center">Center aligned</p>
<p class="text-right">Right aligned</p>

<!-- Text Colors -->
<p class="text-primary">Primary color</p>
<p class="text-secondary">Secondary color</p>
<p class="text-accent">Accent color</p>`} id="typography" />
              </div>

              <div style={{
                background: 'var(--bg-surface, #fff)',
                border: '1px solid var(--border-subtle, #e5e5e5)',
                borderRadius: '12px',
                padding: '2rem',
                marginBottom: '2rem',
              }}>
                <h3 id="spacing" style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem', scrollMarginTop: '90px' }}>
                  Spacing
                </h3>
                <p style={{ marginBottom: '1rem', color: 'var(--text-secondary, #666)' }}>
                  Margin and padding utilities. Scale: 1 unit = 0.25rem (4px by default).
                </p>
                <CodeBlock code={`<!-- Margin (all sides) -->
<div class="m-0">No margin</div>
<div class="m-1">0.25rem margin</div>
<div class="m-2">0.5rem margin</div>
<div class="m-4">1rem margin</div>
<div class="m-6">1.5rem margin</div>
<div class="m-8">2rem margin</div>
<div class="m-12">3rem margin</div>

<!-- Margin (specific sides) -->
<div class="mt-4">Margin top</div>
<div class="mr-4">Margin right</div>
<div class="mb-4">Margin bottom</div>
<div class="ml-4">Margin left</div>
<div class="mx-4">Margin horizontal (left + right)</div>
<div class="my-4">Margin vertical (top + bottom)</div>
<div class="mx-auto">Centered horizontally</div>

<!-- Padding (all sides) -->
<div class="p-0">No padding</div>
<div class="p-1">0.25rem padding</div>
<div class="p-2">0.5rem padding</div>
<div class="p-4">1rem padding</div>
<div class="p-6">1.5rem padding</div>
<div class="p-8">2rem padding</div>

<!-- Padding (specific sides) -->
<div class="pt-4">Padding top</div>
<div class="pr-4">Padding right</div>
<div class="pb-4">Padding bottom</div>
<div class="pl-4">Padding left</div>
<div class="px-4">Padding horizontal</div>
<div class="py-4">Padding vertical</div>

<!-- Gap (for flex/grid) -->
<div class="flex gap-2">Small gap</div>
<div class="flex gap-4">Medium gap</div>
<div class="flex gap-8">Large gap</div>`} id="spacing" />
              </div>

              <div style={{
                background: 'var(--bg-surface, #fff)',
                border: '1px solid var(--border-subtle, #e5e5e5)',
                borderRadius: '12px',
                padding: '2rem',
                marginBottom: '2rem',
              }}>
                <h3 id="layout" style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem', scrollMarginTop: '90px' }}>
                  Layout
                </h3>
                <p style={{ marginBottom: '1rem', color: 'var(--text-secondary, #666)' }}>
                  Flexbox, grid, and display utilities for modern layouts.
                </p>
                <CodeBlock code={`<!-- Flexbox -->
<div class="flex">Basic flex container</div>
<div class="flex items-center">Vertically centered items</div>
<div class="flex items-start">Items at start</div>
<div class="flex items-end">Items at end</div>
<div class="flex justify-center">Horizontally centered</div>
<div class="flex justify-between">Space between items</div>
<div class="flex justify-around">Space around items</div>
<div class="flex flex-col">Column direction</div>
<div class="flex flex-row">Row direction (default)</div>
<div class="flex flex-wrap">Allow wrapping</div>

<!-- Grid -->
<div class="grid grid-cols-2">2 columns</div>
<div class="grid grid-cols-3">3 columns</div>
<div class="grid grid-cols-4">4 columns</div>
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  Responsive grid
</div>

<!-- Display -->
<div class="block">Block element</div>
<div class="inline">Inline element</div>
<div class="inline-block">Inline block</div>
<div class="hidden">Hidden element</div>

<!-- Width & Height -->
<div class="w-full">Full width</div>
<div class="w-1/2">50% width</div>
<div class="w-1/3">33.33% width</div>
<div class="h-full">Full height</div>
<div class="h-screen">100vh height</div>

<!-- Container -->
<div class="container mx-auto">
  Centered container with max-width
</div>`} id="layout" />
              </div>

              <div style={{
                background: 'var(--bg-surface, #fff)',
                border: '1px solid var(--border-subtle, #e5e5e5)',
                borderRadius: '12px',
                padding: '2rem',
                marginBottom: '2rem',
              }}>
                <h3 id="colors" style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem', scrollMarginTop: '90px' }}>
                  Colors
                </h3>
                <p style={{ marginBottom: '1rem', color: 'var(--text-secondary, #666)' }}>
                  Semantic color classes that adapt to your theme.
                </p>
                <CodeBlock code={`<!-- Background Colors -->
<div class="bg-body">Body background</div>
<div class="bg-surface">Surface background</div>
<div class="bg-surface-secondary">Secondary surface</div>
<div class="bg-primary">Primary color</div>
<div class="bg-accent">Accent color</div>
<div class="bg-success">Success (green)</div>
<div class="bg-warning">Warning (yellow)</div>
<div class="bg-error">Error (red)</div>
<div class="bg-info">Info (blue)</div>

<!-- Text Colors -->
<p class="text-primary">Primary text</p>
<p class="text-secondary">Secondary text</p>
<p class="text-tertiary">Tertiary text</p>
<p class="text-accent">Accent text</p>
<p class="text-success">Success text</p>
<p class="text-warning">Warning text</p>
<p class="text-error">Error text</p>
<p class="text-info">Info text</p>

<!-- Border Colors -->
<div class="border border-subtle">Subtle border</div>
<div class="border border-default">Default border</div>
<div class="border border-strong">Strong border</div>
<div class="border border-primary">Primary border</div>`} id="colors" />
              </div>

              <div style={{
                background: 'var(--bg-surface, #fff)',
                border: '1px solid var(--border-subtle, #e5e5e5)',
                borderRadius: '12px',
                padding: '2rem',
                marginBottom: '2rem',
              }}>
                <h3 id="borders" style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem', scrollMarginTop: '90px' }}>
                  Borders & Effects
                </h3>
                <CodeBlock code={`<!-- Borders -->
<div class="border">All borders</div>
<div class="border-t">Top border only</div>
<div class="border-r">Right border only</div>
<div class="border-b">Bottom border only</div>
<div class="border-l">Left border only</div>

<!-- Border Radius -->
<div class="rounded">0.25rem radius</div>
<div class="rounded-md">0.375rem radius</div>
<div class="rounded-lg">0.5rem radius</div>
<div class="rounded-xl">0.75rem radius</div>
<div class="rounded-2xl">1rem radius</div>
<div class="rounded-full">Fully rounded (pill/circle)</div>

<!-- Shadows -->
<div class="shadow-sm">Small shadow</div>
<div class="shadow">Default shadow</div>
<div class="shadow-md">Medium shadow</div>
<div class="shadow-lg">Large shadow</div>
<div class="shadow-xl">Extra large shadow</div>

<!-- Opacity -->
<div class="opacity-0">Invisible</div>
<div class="opacity-50">50% opacity</div>
<div class="opacity-75">75% opacity</div>
<div class="opacity-100">Fully visible</div>`} id="borders" />
              </div>

              <div style={{
                background: 'var(--bg-surface, #fff)',
                border: '1px solid var(--border-subtle, #e5e5e5)',
                borderRadius: '12px',
                padding: '2rem',
              }}>
                <h3 id="custom-values" style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem', scrollMarginTop: '90px' }}>
                  Custom Values
                </h3>
                <p style={{ marginBottom: '1rem', color: 'var(--text-secondary, #666)' }}>
                  Use bracket syntax for any custom value - just like Tailwind CSS!
                </p>
                <CodeBlock code={`<!-- Custom Sizes -->
<div class="text-[38px]">Custom font size</div>
<div class="w-[420px]">Custom width</div>
<div class="h-[75vh]">Custom height</div>
<div class="p-[2.5rem]">Custom padding</div>
<div class="m-[3em]">Custom margin</div>

<!-- Custom Colors -->
<div class="bg-[#FF6B6B]">Custom hex color</div>
<div class="text-[rgb(100,200,50)]">Custom RGB</div>

<!-- Custom Gaps -->
<div class="flex gap-[2.5rem]">Custom gap</div>

<!-- Any CSS Property -->
<div class="w-[clamp(200px,50%,600px)]">
  Custom responsive width
</div>`} id="custom-values" />
              </div>
            </section>

            {/* JavaScript */}
            <section id="javascript" style={{ marginBottom: '4rem', scrollMarginTop: '90px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
                <Zap size={28} color="var(--primary-500, #0066cc)" />
                <h2 style={{ fontSize: '2rem', fontWeight: 700, margin: 0 }}>JavaScript Features</h2>
              </div>

              <div style={{
                background: 'var(--bg-surface, #fff)',
                border: '1px solid var(--border-subtle, #e5e5e5)',
                borderRadius: '12px',
                padding: '2rem',
                marginBottom: '2rem',
              }}>
                <h3 id="typewriter" style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem', scrollMarginTop: '90px' }}>
                  Typewriter Effect
                </h3>
                <p style={{ marginBottom: '1rem', color: 'var(--text-secondary, #666)' }}>
                  Four typewriter styles available: default, realistic, cmd, and hacker.
                </p>
                <CodeBlock code={`<!-- Basic Typewriter -->
<h1 data-typewriter="Hello, World!"
    data-typewriter-speed="100">
</h1>

<!-- Realistic Style (random delays) -->
<h1 data-typewriter="Typing like a human..."
    data-typewriter-style="realistic"
    data-typewriter-speed="100">
</h1>

<!-- CMD Style (computer terminal) -->
<h1 data-typewriter="System starting..."
    data-typewriter-style="cmd"
    data-typewriter-speed="50">
</h1>

<!-- Hacker Style (matrix-like) -->
<h1 data-typewriter="Access granted..."
    data-typewriter-style="hacker"
    data-typewriter-speed="30">
</h1>

<!-- Options -->
<!-- speed: milliseconds between characters (default: 100) -->
<!-- style: default | realistic | cmd | hacker -->
<!-- cursor: true | false (show blinking cursor) -->`} id="typewriter" />
              </div>

              <div style={{
                background: 'var(--bg-surface, #fff)',
                border: '1px solid var(--border-subtle, #e5e5e5)',
                borderRadius: '12px',
                padding: '2rem',
                marginBottom: '2rem',
              }}>
                <h3 id="scroll-animations" style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem', scrollMarginTop: '90px' }}>
                  Scroll Animations
                </h3>
                <p style={{ marginBottom: '1rem', color: 'var(--text-secondary, #666)' }}>
                  Animate elements as they scroll into view.
                </p>
                <CodeBlock code={`<!-- Fade Up Animation -->
<div data-scroll-animate="fade-up">
  Fades in from bottom
</div>

<!-- Fade Down Animation -->
<div data-scroll-animate="fade-down">
  Fades in from top
</div>

<!-- Fade Left Animation -->
<div data-scroll-animate="fade-left">
  Fades in from right
</div>

<!-- Fade Right Animation -->
<div data-scroll-animate="fade-right">
  Fades in from left
</div>

<!-- Scale Animation -->
<div data-scroll-animate="scale">
  Scales up on scroll
</div>

<!-- Custom Delay -->
<div data-scroll-animate="fade-up"
     data-scroll-delay="200">
  Delayed animation
</div>`} id="scroll-animations" />
              </div>

              <div style={{
                background: 'var(--bg-surface, #fff)',
                border: '1px solid var(--border-subtle, #e5e5e5)',
                borderRadius: '12px',
                padding: '2rem',
                marginBottom: '2rem',
              }}>
                <h3 id="modals" style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem', scrollMarginTop: '90px' }}>
                  Modals
                </h3>
                <CodeBlock code={`<!-- Modal Structure -->
<div class="modal" id="myModal">
  <div class="modal-backdrop"></div>
  <div class="modal-content">
    <h2>Modal Title</h2>
    <p>Modal content goes here</p>
    <button data-modal-close>Close</button>
  </div>
</div>

<!-- Open Modal -->
<button data-modal-open="myModal">
  Open Modal
</button>

<!-- Or with JavaScript -->
<script>
// Open
document.querySelector('[data-modal-open="myModal"]').click();

// Close
document.querySelector('[data-modal-close]').click();
</script>`} id="modals" />
              </div>

              <div style={{
                background: 'var(--bg-surface, #fff)',
                border: '1px solid var(--border-subtle, #e5e5e5)',
                borderRadius: '12px',
                padding: '2rem',
                marginBottom: '2rem',
              }}>
                <h3 id="accordions" style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem', scrollMarginTop: '90px' }}>
                  Accordions
                </h3>
                <CodeBlock code={`<!-- Accordion Structure -->
<div class="accordion">
  <div class="accordion-item">
    <button class="accordion-header">
      First Section
    </button>
    <div class="accordion-content">
      <p>Content for first section</p>
    </div>
  </div>

  <div class="accordion-item">
    <button class="accordion-header">
      Second Section
    </button>
    <div class="accordion-content">
      <p>Content for second section</p>
    </div>
  </div>
</div>

<!-- Auto-initialized on page load -->
<!-- Click headers to toggle content -->`} id="accordions" />
              </div>

              <div style={{
                background: 'var(--bg-surface, #fff)',
                border: '1px solid var(--border-subtle, #e5e5e5)',
                borderRadius: '12px',
                padding: '2rem',
              }}>
                <h3 id="more-features" style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem', scrollMarginTop: '90px' }}>
                  More Features
                </h3>
                <p style={{ marginBottom: '1rem', color: 'var(--text-secondary, #666)' }}>
                  Additional JavaScript utilities included:
                </p>
                <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-secondary, #666)', lineHeight: 1.8 }}>
                  <li><strong>Hamburger Menu:</strong> data-hamburger attribute for mobile navigation</li>
                  <li><strong>Theme Switcher:</strong> data-theme-switcher for theme selection</li>
                  <li><strong>Tabs:</strong> Tab navigation component with data-tab attributes</li>
                  <li><strong>Form Validation:</strong> Automatic form validation with data-validate</li>
                  <li><strong>Smooth Scroll:</strong> Automatic smooth scrolling for anchor links</li>
                  <li><strong>Copy to Clipboard:</strong> data-copy for copy buttons</li>
                  <li><strong>Tooltips:</strong> data-tooltip for hover tooltips</li>
                  <li><strong>Dropdowns:</strong> data-dropdown for dropdown menus</li>
                  <li><strong>Lazy Loading:</strong> data-lazy for lazy-loaded images</li>
                  <li><strong>Parallax:</strong> data-parallax for parallax scroll effects</li>
                </ul>
                <p style={{ marginTop: '1rem', color: 'var(--text-secondary, #666)', fontSize: '0.875rem' }}>
                  All features auto-initialize on page load. No manual setup required!
                </p>
              </div>
            </section>

            {/* Icons */}
            <section id="icons" style={{ scrollMarginTop: '90px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
                <ImageIcon size={28} color="var(--primary-500, #0066cc)" />
                <h2 style={{ fontSize: '2rem', fontWeight: 700, margin: 0 }}>Icons</h2>
              </div>

              <div style={{
                background: 'var(--bg-surface, #fff)',
                border: '1px solid var(--border-subtle, #e5e5e5)',
                borderRadius: '12px',
                padding: '2rem',
                marginBottom: '2rem',
              }}>
                <h3 id="using-icons" style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem', scrollMarginTop: '90px' }}>
                  Using Icons
                </h3>
                <p style={{ marginBottom: '1rem', color: 'var(--text-secondary, #666)' }}>
                  50+ SVG icons available as sprites. Reference them with the &lt;use&gt; element:
                </p>
                <CodeBlock code={`<!-- Basic Icon -->
<svg class="icon">
  <use href="assets/icons.svg#icon-heart"></use>
</svg>

<!-- With Size Classes -->
<svg class="icon icon-sm">Small icon</svg>
<svg class="icon icon-md">Medium icon</svg>
<svg class="icon icon-lg">Large icon</svg>
<svg class="icon icon-xl">Extra large icon</svg>

<!-- With Color -->
<svg class="icon" style="color: var(--primary-500)">
  <use href="assets/icons.svg#icon-star"></use>
</svg>

<!-- Available Icons -->
<!-- menu, close, search, user, settings, heart, star, -->
<!-- check, x, plus, minus, arrow-left, arrow-right, -->
<!-- arrow-up, arrow-down, home, mail, phone, map-pin, -->
<!-- calendar, clock, download, upload, and more... -->`} id="using-icons" />
              </div>

              <div style={{
                background: 'var(--bg-surface, #fff)',
                border: '1px solid var(--border-subtle, #e5e5e5)',
                borderRadius: '12px',
                padding: '2rem',
              }}>
                <h3 id="icon-sizes" style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem', scrollMarginTop: '90px' }}>
                  Icon Sizes
                </h3>
                <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-secondary, #666)', lineHeight: 1.8 }}>
                  <li><code style={{ background: 'var(--bg-surface-secondary, #f1f1f1)', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>icon-sm</code> - 16px</li>
                  <li><code style={{ background: 'var(--bg-surface-secondary, #f1f1f1)', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>icon-md</code> - 24px (default)</li>
                  <li><code style={{ background: 'var(--bg-surface-secondary, #f1f1f1)', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>icon-lg</code> - 32px</li>
                  <li><code style={{ background: 'var(--bg-surface-secondary, #f1f1f1)', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>icon-xl</code> - 48px</li>
                </ul>
              </div>
            </section>

            {/* Final CTA */}
            <div style={{
              marginTop: '4rem',
              padding: '2rem',
              background: 'var(--bg-surface-secondary, #f1f1f1)',
              borderRadius: '12px',
              textAlign: 'center'
            }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>
                Need More Help?
              </h3>
              <p style={{ color: 'var(--text-secondary, #666)', marginBottom: '1.5rem' }}>
                Try the interactive playground or explore learning tutorials
              </p>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <a href="/playground" style={{
                  display: 'inline-block',
                  padding: '0.75rem 1.5rem',
                  background: 'var(--primary-500, #0066cc)',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '8px',
                  fontWeight: 600
                }}>
                  Try Playground
                </a>
                <a href="/learn" style={{
                  display: 'inline-block',
                  padding: '0.75rem 1.5rem',
                  border: '2px solid var(--border-subtle, #e5e5e5)',
                  color: 'var(--text-primary)',
                  textDecoration: 'none',
                  borderRadius: '8px',
                  fontWeight: 600
                }}>
                  View Tutorials
                </a>
              </div>
            </div>
          </div>
        </main>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .doc-sidebar {
            display: block !important;
          }
        }

        @media (max-width: 767px) {
          main {
            padding: 2rem 1rem !important;
          }

          h1 {
            font-size: 2rem !important;
          }

          h2 {
            font-size: 1.5rem !important;
          }

          h3 {
            font-size: 1.25rem !important;
          }

          pre {
            font-size: 0.75rem !important;
            padding: 1rem !important;
          }

          code {
            word-break: break-all;
            white-space: pre-wrap !important;
          }
        }

        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </>
  );
}

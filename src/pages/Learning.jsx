import { Helmet } from 'react-helmet-async';
import { FileText, Video, MessageCircle, PenTool, Code, Layout, Palette, Zap, BookOpen, ChevronRight, Copy, Check } from 'lucide-react';
import { useState } from 'react';

export default function Learning() {
  const [copiedId, setCopiedId] = useState(null);
  const [expandedSection, setExpandedSection] = useState(null);

  const copyCode = (code, id) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const tutorials = [
    {
      id: 1,
      title: 'Getting Started with HTML & CSS',
      difficulty: 'Beginner',
      duration: '20 min',
      topics: ['HTML Basics', 'CSS Fundamentals', 'Web Structure'],
      icon: BookOpen,
      color: '#10b981',
      content: {
        intro: 'Learn the fundamentals of HTML and CSS before diving into Web Foundation.',
        sections: [
          {
            title: 'HTML Structure',
            code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My First Webpage</title>
</head>
<body>
  <h1>Hello, World!</h1>
  <p>This is my first webpage.</p>
</body>
</html>`,
            explanation: 'Every HTML document starts with a DOCTYPE declaration, then an <html> element containing <head> and <body> sections. The head contains metadata, while the body contains visible content.'
          },
          {
            title: 'Basic CSS Styling',
            code: `<style>
  body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 20px;
  }

  h1 {
    color: #333;
    font-size: 32px;
  }

  p {
    color: #666;
    line-height: 1.6;
  }
</style>`,
            explanation: 'CSS lets you style HTML elements. You select elements and apply properties like color, font-size, and spacing.'
          }
        ]
      }
    },
    {
      id: 2,
      title: 'Installing Web Foundation',
      difficulty: 'Beginner',
      duration: '10 min',
      topics: ['Installation', 'Setup', 'Configuration'],
      icon: Zap,
      color: '#3b82f6',
      content: {
        intro: 'Get Web Foundation up and running in your project in minutes.',
        sections: [
          {
            title: 'Method 1: NPX (Recommended)',
            code: `npx @hachiwastudios/web-foundation my-project
cd my-project
# Open index.html in your browser`,
            explanation: 'This creates a complete project folder with all files ready to go. No additional setup needed!'
          },
          {
            title: 'Method 2: NPM Install',
            code: `npm install @hachiwastudios/web-foundation`,
            explanation: 'Add Web Foundation to an existing project as a dependency.'
          },
          {
            title: 'Method 3: CDN (Quick Prototyping)',
            code: `<!DOCTYPE html>
<html lang="en" data-theme="default">
<head>
  <link rel="stylesheet" href="https://unpkg.com/@hachiwastudios/web-foundation@1.0.0/template/assets/css/utility.css">
</head>
<body>
  <!-- Your content here -->
</body>
</html>`,
            explanation: 'Include via CDN for quick prototyping. No installation required - just add the link tag!'
          }
        ]
      }
    },
    {
      id: 3,
      title: 'Mastering Utility Classes',
      difficulty: 'Intermediate',
      duration: '30 min',
      topics: ['Utilities', 'Layout', 'Spacing', 'Typography'],
      icon: Code,
      color: '#8b5cf6',
      content: {
        intro: 'Learn how to build layouts using Web Foundation utility classes without writing custom CSS.',
        sections: [
          {
            title: 'Spacing Utilities',
            code: `<!-- Margin -->
<div class="m-4">Margin on all sides</div>
<div class="mx-auto">Centered horizontally</div>
<div class="mt-8 mb-4">Top and bottom margins</div>

<!-- Padding -->
<div class="p-6">Padding on all sides</div>
<div class="px-4 py-2">Horizontal and vertical padding</div>`,
            explanation: 'Use m-* for margins and p-* for padding. Numbers represent rem units (4 = 1rem = 16px by default).'
          },
          {
            title: 'Typography Utilities',
            code: `<h1 class="text-4xl font-bold">Large Bold Heading</h1>
<p class="text-lg text-secondary">Secondary text color</p>
<p class="text-center font-semibold">Centered, semi-bold</p>

<!-- Custom sizes with bracket notation -->
<h2 class="text-[42px] font-[700]">Custom size and weight</h2>`,
            explanation: 'Control text size, weight, alignment, and color. Use bracket syntax for custom values!'
          },
          {
            title: 'Layout with Flexbox',
            code: `<div class="flex items-center justify-between gap-4">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>

<div class="flex flex-col md:flex-row gap-6">
  <div class="flex-1">Column 1</div>
  <div class="flex-1">Column 2</div>
</div>`,
            explanation: 'Build flexible layouts with flexbox utilities. Responsive prefixes like md: apply styles on medium screens and above.'
          },
          {
            title: 'Grid Layouts',
            code: `<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
  <div class="card p-4">Card 1</div>
  <div class="card p-4">Card 2</div>
  <div class="card p-4">Card 3</div>
</div>`,
            explanation: 'Create responsive grid layouts. This example shows 1 column on mobile, 3 columns on medium screens and up.'
          }
        ]
      }
    },
    {
      id: 4,
      title: 'Working with Themes',
      difficulty: 'Beginner',
      duration: '15 min',
      topics: ['Themes', 'Colors', 'Customization'],
      icon: Palette,
      color: '#f59e0b',
      content: {
        intro: 'Web Foundation includes 15 professional themes. Learn how to use and switch between them.',
        sections: [
          {
            title: 'Applying a Theme',
            code: `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <link rel="stylesheet" href="...web-foundation.css">
</head>
<body>
  <!-- Your themed content -->
</body>
</html>`,
            explanation: 'Set the data-theme attribute on the <html> element. Available themes: default, dark, portfolio, girly, gaming, hacker, corporate, nature, creative, minimal, sunset, tech, pastel, ocean, retro.'
          },
          {
            title: 'Using Theme Colors',
            code: `<button class="btn btn-primary">Primary Button</button>
<button class="btn btn-secondary">Secondary Button</button>

<div class="bg-surface p-4">
  <h3 class="text-primary">Primary color text</h3>
  <p class="text-secondary">Secondary color text</p>
</div>

<div class="border border-subtle rounded-lg p-6">
  Subtle border
</div>`,
            explanation: 'Use semantic color classes that automatically adapt to your theme. No need to specify exact colors!'
          },
          {
            title: 'Dynamic Theme Switching',
            code: `<button onclick="setTheme('dark')">Dark Mode</button>
<button onclick="setTheme('default')">Light Mode</button>

<script>
function setTheme(themeName) {
  document.documentElement.setAttribute('data-theme', themeName);
  localStorage.setItem('theme', themeName);
}

// Load saved theme on page load
window.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('theme') || 'default';
  setTheme(savedTheme);
});
</script>`,
            explanation: 'Implement theme switching with JavaScript. This example saves the user preference to localStorage.'
          }
        ]
      }
    },
    {
      id: 5,
      title: 'Building Real Components',
      difficulty: 'Intermediate',
      duration: '45 min',
      topics: ['Components', 'Cards', 'Forms', 'Navigation'],
      icon: Layout,
      color: '#ec4899',
      content: {
        intro: 'Learn to build production-ready components using Web Foundation utilities.',
        sections: [
          {
            title: 'Hero Section',
            code: `<div class="text-center py-20 px-4">
  <h1 class="text-5xl md:text-6xl font-bold mb-6">
    Welcome to My Website
  </h1>
  <p class="text-xl text-secondary max-w-2xl mx-auto mb-8">
    Build amazing websites with Web Foundation
  </p>
  <div class="flex gap-4 justify-center">
    <button class="btn btn-primary btn-lg">Get Started</button>
    <button class="btn btn-outline btn-lg">Learn More</button>
  </div>
</div>`,
            explanation: 'A classic hero section with responsive typography, centered content, and call-to-action buttons.'
          },
          {
            title: 'Feature Card Grid',
            code: `<div class="grid grid-cols-1 md:grid-cols-3 gap-6 p-8">
  <div class="card p-6 text-center">
    <div class="text-5xl mb-4">🚀</div>
    <h3 class="text-xl font-semibold mb-2">Fast</h3>
    <p class="text-secondary">Lightning-fast load times</p>
  </div>

  <div class="card p-6 text-center">
    <div class="text-5xl mb-4">🎨</div>
    <h3 class="text-xl font-semibold mb-2">Beautiful</h3>
    <p class="text-secondary">15 stunning themes</p>
  </div>

  <div class="card p-6 text-center">
    <div class="text-5xl mb-4">⚡</div>
    <h3 class="text-xl font-semibold mb-2">Simple</h3>
    <p class="text-secondary">No build tools needed</p>
  </div>
</div>`,
            explanation: 'A responsive grid of feature cards. Automatically adjusts from 1 column on mobile to 3 columns on desktop.'
          },
          {
            title: 'Contact Form',
            code: `<form class="max-w-md mx-auto p-6 card">
  <h2 class="text-2xl font-bold mb-6">Contact Us</h2>

  <div class="mb-4">
    <label class="block text-sm font-semibold mb-2">Name</label>
    <input type="text" class="input w-full" placeholder="Your name">
  </div>

  <div class="mb-4">
    <label class="block text-sm font-semibold mb-2">Email</label>
    <input type="email" class="input w-full" placeholder="your@email.com">
  </div>

  <div class="mb-6">
    <label class="block text-sm font-semibold mb-2">Message</label>
    <textarea class="textarea w-full" rows="4" placeholder="Your message"></textarea>
  </div>

  <button type="submit" class="btn btn-primary w-full">Send Message</button>
</form>`,
            explanation: 'A complete contact form with proper spacing, labels, and themed inputs. The card class provides a nice container.'
          },
          {
            title: 'Navigation Bar',
            code: `<nav class="bg-surface border-b border-subtle px-6 py-4">
  <div class="container mx-auto flex items-center justify-between">
    <div class="text-xl font-bold text-primary">MyBrand</div>

    <div class="flex items-center gap-6">
      <a href="#home" class="text-secondary hover:text-primary">Home</a>
      <a href="#about" class="text-secondary hover:text-primary">About</a>
      <a href="#contact" class="text-secondary hover:text-primary">Contact</a>
      <button class="btn btn-primary btn-sm">Sign Up</button>
    </div>
  </div>
</nav>`,
            explanation: 'A professional navigation bar with logo, links, and a call-to-action button. Fully theme-aware colors.'
          }
        ]
      }
    },
    {
      id: 6,
      title: 'JavaScript Features & Interactions',
      difficulty: 'Advanced',
      duration: '25 min',
      topics: ['JavaScript', 'Animations', 'Interactive'],
      icon: Zap,
      color: '#ef4444',
      content: {
        intro: 'Web Foundation includes JavaScript utilities for animations and interactive components.',
        sections: [
          {
            title: 'Typewriter Effect',
            code: `<h1 data-typewriter="Hello, World!" data-typewriter-speed="100"></h1>

<script src="...web-foundation.js"></script>`,
            explanation: 'Add a typewriter effect with just a data attribute. The speed controls typing delay in milliseconds.'
          },
          {
            title: 'Fade-in Animations',
            code: `<div class="fade-in" style="animation-delay: 0s">
  Fades in immediately
</div>

<div class="fade-in" style="animation-delay: 0.2s">
  Fades in with delay
</div>

<div class="fade-in" style="animation-delay: 0.4s">
  Fades in with more delay
</div>`,
            explanation: 'Use the fade-in class for smooth entrance animations. Stagger delays for a cascading effect.'
          },
          {
            title: 'Modals & Dialogs',
            code: `<button onclick="openModal()">Open Modal</button>

<div id="myModal" class="modal">
  <div class="modal-content">
    <h2>Modal Title</h2>
    <p>Modal content goes here</p>
    <button onclick="closeModal()">Close</button>
  </div>
</div>

<script>
function openModal() {
  document.getElementById('myModal').classList.add('modal-open');
}
function closeModal() {
  document.getElementById('myModal').classList.remove('modal-open');
}
</script>`,
            explanation: 'Create modals with the modal class and toggle with modal-open. Includes backdrop and animations out of the box.'
          }
        ]
      }
    }
  ];

  const resources = [
    { title: 'Cheat Sheet', description: 'Quick reference for all 800+ utilities', icon: FileText, link: '/docs' },
    { title: 'Video Tutorials', description: 'Watch step-by-step video guides', icon: Video, link: '#videos' },
    { title: 'Community Forum', description: 'Get help from other developers', icon: MessageCircle, link: 'https://github.com/hachiwastudios/web-foundation/discussions' },
    { title: 'Blog & Articles', description: 'Tips, tricks, and best practices', icon: PenTool, link: '#blog' },
  ];

  return (
    <>
      <Helmet>
        <title>Learn Web Development - Web Foundation by Hachi wa Studios</title>
        <meta name="description" content="Learn modern web development with comprehensive tutorials on HTML, CSS, and Web Foundation framework" />
      </Helmet>

      {/* Hero */}
      <section style={{
        padding: '5rem 2rem',
        textAlign: 'center',
        background: 'var(--bg-surface-secondary, #f1f1f1)',
        borderBottom: '1px solid var(--border-subtle, #e5e5e5)'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h1 style={{
            fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
            fontWeight: 800,
            marginBottom: '1.5rem',
            color: 'var(--text-primary)'
          }}>
            Learn Web Development
          </h1>
          <p style={{
            fontSize: '1.25rem',
            color: 'var(--text-secondary, #666)',
            lineHeight: 1.6,
            marginBottom: '2rem'
          }}>
            Master HTML, CSS, and the Web Foundation framework with comprehensive,
            hands-on tutorials designed for developers at every skill level.
          </p>
          <div style={{
            display: 'inline-block',
            padding: '0.75rem 1.5rem',
            background: 'var(--primary-500, #0066cc)',
            color: 'white',
            borderRadius: '8px',
            fontSize: '0.875rem',
            fontWeight: 600
          }}>
            {tutorials.length} Interactive Tutorials
          </div>
        </div>
      </section>

      {/* Learning Paths */}
      <section style={{ padding: '4rem 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: 'clamp(1.75rem, 3vw, 2.25rem)',
            fontWeight: 700,
            textAlign: 'center',
            marginBottom: '3rem',
            color: 'var(--text-primary)'
          }}>
            Choose Your Learning Path
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem',
            marginBottom: '4rem'
          }}>
            {[
              {
                title: 'Beginner Path',
                description: 'Start from scratch with HTML, CSS basics, and Web Foundation fundamentals',
                duration: '2-3 hours',
                tutorials: '3 tutorials',
                color: '#10b981'
              },
              {
                title: 'Intermediate Path',
                description: 'Master utility classes, layouts, and component building',
                duration: '3-4 hours',
                tutorials: '2 tutorials',
                color: '#3b82f6'
              },
              {
                title: 'Advanced Path',
                description: 'Learn JavaScript features, animations, and advanced techniques',
                duration: '2-3 hours',
                tutorials: '1 tutorial',
                color: '#8b5cf6'
              },
            ].map((path, i) => (
              <div
                key={i}
                style={{
                  background: 'var(--bg-surface, #fff)',
                  padding: '2rem',
                  borderRadius: '12px',
                  border: '1px solid var(--border-subtle, #e5e5e5)',
                  borderLeft: `4px solid ${path.color}`,
                  transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: 600,
                  marginBottom: '0.75rem',
                  color: path.color
                }}>
                  {path.title}
                </h3>
                <p style={{
                  color: 'var(--text-secondary, #666)',
                  marginBottom: '1.5rem',
                  lineHeight: 1.6
                }}>
                  {path.description}
                </p>
                <div style={{
                  display: 'flex',
                  gap: '1rem',
                  fontSize: '0.875rem',
                  color: 'var(--text-tertiary, #999)',
                  fontWeight: 600
                }}>
                  <span>{path.duration}</span>
                  <span>•</span>
                  <span>{path.tutorials}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tutorials */}
      <section style={{
        padding: '4rem 2rem',
        background: 'var(--bg-surface-secondary, #f1f1f1)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: 'clamp(1.75rem, 3vw, 2.25rem)',
            fontWeight: 700,
            textAlign: 'center',
            marginBottom: '1rem',
            color: 'var(--text-primary)'
          }}>
            Interactive Tutorials
          </h2>
          <p style={{
            textAlign: 'center',
            color: 'var(--text-secondary, #666)',
            marginBottom: '3rem',
            fontSize: '1.125rem'
          }}>
            Click any tutorial to expand and start learning
          </p>

          <div style={{
            display: 'grid',
            gap: '1.5rem'
          }}>
            {tutorials.map((tutorial) => {
              const IconComponent = tutorial.icon;
              const isExpanded = expandedSection === tutorial.id;

              return (
                <div
                  key={tutorial.id}
                  style={{
                    background: 'var(--bg-surface, #fff)',
                    borderRadius: '12px',
                    border: '1px solid var(--border-subtle, #e5e5e5)',
                    overflow: 'hidden',
                    transition: 'all 0.3s'
                  }}
                >
                  {/* Tutorial Header */}
                  <button
                    onClick={() => setExpandedSection(isExpanded ? null : tutorial.id)}
                    style={{
                      width: '100%',
                      padding: '1.5rem 2rem',
                      background: 'transparent',
                      border: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1.5rem',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all 0.2s'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'var(--bg-surface-secondary, #f1f1f1)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent';
                    }}
                  >
                    <div style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: '12px',
                      background: tutorial.color + '15',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <IconComponent size={28} color={tutorial.color} />
                    </div>

                    <div style={{ flex: 1 }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        marginBottom: '0.5rem',
                        flexWrap: 'wrap'
                      }}>
                        <h3 style={{
                          fontSize: '1.25rem',
                          fontWeight: 600,
                          color: 'var(--text-primary)'
                        }}>
                          {tutorial.title}
                        </h3>
                        <div style={{
                          display: 'flex',
                          gap: '0.5rem',
                          alignItems: 'center'
                        }}>
                          <span style={{
                            padding: '0.25rem 0.75rem',
                            borderRadius: '999px',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            background: tutorial.difficulty === 'Beginner' ? '#d1fae5' : tutorial.difficulty === 'Intermediate' ? '#dbeafe' : '#ede9fe',
                            color: tutorial.difficulty === 'Beginner' ? '#047857' : tutorial.difficulty === 'Intermediate' ? '#1e40af' : '#6d28d9'
                          }}>
                            {tutorial.difficulty}
                          </span>
                          <span style={{
                            fontSize: '0.875rem',
                            color: 'var(--text-tertiary, #999)',
                            fontWeight: 500
                          }}>
                            {tutorial.duration}
                          </span>
                        </div>
                      </div>

                      <div style={{
                        display: 'flex',
                        gap: '0.5rem',
                        flexWrap: 'wrap'
                      }}>
                        {tutorial.topics.map((topic, i) => (
                          <span
                            key={i}
                            style={{
                              padding: '0.25rem 0.5rem',
                              background: 'var(--bg-surface-secondary, #f1f1f1)',
                              borderRadius: '4px',
                              fontSize: '0.75rem',
                              color: 'var(--text-secondary, #666)'
                            }}
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>

                    <ChevronRight
                      size={24}
                      style={{
                        transform: isExpanded ? 'rotate(90deg)' : 'rotate(0)',
                        transition: 'transform 0.3s',
                        color: 'var(--text-tertiary, #999)',
                        flexShrink: 0
                      }}
                    />
                  </button>

                  {/* Tutorial Content */}
                  {isExpanded && (
                    <div style={{
                      padding: '0 2rem 2rem 2rem',
                      borderTop: '1px solid var(--border-subtle, #e5e5e5)'
                    }}>
                      <p style={{
                        fontSize: '1.125rem',
                        color: 'var(--text-secondary, #666)',
                        marginBottom: '2rem',
                        marginTop: '2rem',
                        lineHeight: 1.6
                      }}>
                        {tutorial.content.intro}
                      </p>

                      {tutorial.content.sections.map((section, idx) => (
                        <div
                          key={idx}
                          style={{
                            marginBottom: '2rem',
                            padding: '1.5rem',
                            background: 'var(--bg-surface-secondary, #f1f1f1)',
                            borderRadius: '8px'
                          }}
                        >
                          <h4 style={{
                            fontSize: '1.125rem',
                            fontWeight: 600,
                            marginBottom: '1rem',
                            color: 'var(--text-primary)'
                          }}>
                            {section.title}
                          </h4>

                          <div style={{
                            position: 'relative',
                            marginBottom: '1rem'
                          }}>
                            <pre style={{
                              background: '#1e1e1e',
                              color: '#d4d4d4',
                              padding: '1.5rem',
                              borderRadius: '8px',
                              overflow: 'auto',
                              fontSize: '0.875rem',
                              lineHeight: 1.6,
                              fontFamily: '"Fira Code", "Consolas", "Monaco", monospace',
                              margin: 0
                            }}>
                              <code>{section.code}</code>
                            </pre>

                            <button
                              onClick={() => copyCode(section.code, `${tutorial.id}-${idx}`)}
                              style={{
                                position: 'absolute',
                                top: '0.75rem',
                                right: '0.75rem',
                                padding: '0.5rem',
                                background: copiedId === `${tutorial.id}-${idx}` ? 'var(--primary-500, #0066cc)' : 'rgba(255,255,255,0.1)',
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
                              {copiedId === `${tutorial.id}-${idx}` ? (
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

                          <p style={{
                            color: 'var(--text-secondary, #666)',
                            lineHeight: 1.6
                          }}>
                            {section.explanation}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Resources */}
      <section style={{ padding: '4rem 2rem' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: 'clamp(1.75rem, 3vw, 2.25rem)',
            fontWeight: 700,
            textAlign: 'center',
            marginBottom: '3rem',
            color: 'var(--text-primary)'
          }}>
            Additional Resources
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1.5rem'
          }}>
            {resources.map((resource, i) => {
              const IconComponent = resource.icon;
              return (
                <a
                  key={i}
                  href={resource.link}
                  style={{
                    background: 'var(--bg-surface, #fff)',
                    padding: '2rem',
                    borderRadius: '12px',
                    border: '1px solid var(--border-subtle, #e5e5e5)',
                    textDecoration: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '12px',
                    background: 'var(--bg-surface-secondary, #f1f1f1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1rem'
                  }}>
                    <IconComponent size={32} color="var(--primary-500, #0066cc)" />
                  </div>

                  <h3 style={{
                    fontSize: '1.125rem',
                    fontWeight: 600,
                    marginBottom: '0.5rem',
                    color: 'var(--text-primary)'
                  }}>
                    {resource.title}
                  </h3>

                  <p style={{
                    color: 'var(--text-secondary, #666)',
                    fontSize: '0.9375rem',
                    lineHeight: 1.5
                  }}>
                    {resource.description}
                  </p>
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

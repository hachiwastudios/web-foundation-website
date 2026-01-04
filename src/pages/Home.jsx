import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Palette, Zap, Sparkles, Rocket, Target, Lightbulb, Copy, Check, Terminal, Book, Play } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import ProjectStatus from '../components/common/ProjectStatus';

export default function Home() {
  const [copiedCommand, setCopiedCommand] = useState(null);
  const [typewriterText, setTypewriterText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const [visibleSections, setVisibleSections] = useState(new Set());

  const fullText = 'Build Faster.\nShip Better.\nCode Smarter.';

  const aboutRef = useRef(null);
  const quickStartRef = useRef(null);
  const featuresRef = useRef(null);
  const ctaRef = useRef(null);

  // Typewriter effect
  useEffect(() => {
    let currentIndex = 0;
    const typingSpeed = 80;

    const typeNextChar = () => {
      if (currentIndex <= fullText.length) {
        setTypewriterText(fullText.slice(0, currentIndex));
        currentIndex++;
        setTimeout(typeNextChar, typingSpeed);
      }
    };

    typeNextChar();

    // Cursor blink effect
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 530);

    return () => clearInterval(cursorInterval);
  }, []);

  // Scroll animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setVisibleSections(prev => new Set([...prev, entry.target.dataset.section]));
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    const sections = [aboutRef, quickStartRef, featuresRef, ctaRef];
    sections.forEach(ref => {
      if (ref.current) {
        observer.observe(ref.current);
      }
    });

    return () => observer.disconnect();
  }, []);

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedCommand(id);
    setTimeout(() => setCopiedCommand(null), 2000);
  };

  // Animation styles helper
  const getAnimationStyle = (sectionName) => ({
    opacity: visibleSections.has(sectionName) ? 1 : 0,
    transform: visibleSections.has(sectionName) ? 'translateY(0)' : 'translateY(30px)',
    transition: 'opacity 0.6s ease-out, transform 0.6s ease-out'
  });

  const features = [
    {
      title: '15 Professional Themes',
      description: 'Switch instantly between beautiful color palettes designed for different use cases - from corporate to creative, dark to light',
      icon: Palette
    },
    {
      title: '800+ Utility Classes',
      description: 'Build layouts without writing custom CSS. Custom values supported with bracket syntax like text-[38px]',
      icon: Zap
    },
    {
      title: '50+ SVG Icons',
      description: 'Beautiful icon system with sizing and coloring utilities built-in. No external dependencies required',
      icon: Sparkles
    },
    {
      title: '20+ JavaScript Utilities',
      description: 'Typewriter effects, modals, accordions, animations - all with simple data attributes. No framework needed',
      icon: Rocket
    },
    {
      title: 'Zero Build Tools',
      description: 'Works immediately. No webpack, no babel, no configuration needed. Just include and start building',
      icon: Target
    },
    {
      title: 'VS Code Intellisense',
      description: 'Full autocomplete support for all utilities and custom values. Enhanced developer experience out of the box',
      icon: Lightbulb
    },
  ];

  const quickStartSteps = [
    {
      id: 'npx',
      title: 'Create New Project (Recommended)',
      command: 'npx @hachiwastudios/web-foundation my-project',
      description: 'Scaffolds a complete project with all files ready to go'
    },
    {
      id: 'npm',
      title: 'Add to Existing Project',
      command: 'npm install @hachiwastudios/web-foundation',
      description: 'Install as a dependency in your current project'
    },
    {
      id: 'cdn',
      title: 'Quick Prototype with CDN',
      command: '<link rel="stylesheet" href="https://unpkg.com/@hachiwastudios/web-foundation@1.0.0/template/assets/css/utility.css">',
      description: 'No installation needed - just add to your HTML'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Web Foundation - Modern Web Development Framework by Hachi wa Studios</title>
        <meta name="description" content="Professional web development framework with 15 themes, 800+ utilities, and 50+ icons. Built by Hachi wa Studios for developers who value craft and efficiency." />
      </Helmet>

      {/* Hero Section */}
      <section style={{
        padding: '6rem 2rem',
        textAlign: 'center',
        background: 'var(--bg-body)',
        borderBottom: '1px solid var(--border-subtle, #e5e5e5)'
      }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{
            display: 'inline-block',
            padding: '0.5rem 1rem',
            background: 'var(--bg-surface-secondary, #f1f1f1)',
            borderRadius: '50px',
            fontSize: '0.875rem',
            fontWeight: 600,
            color: 'var(--primary-500, #0066cc)',
            marginBottom: '2rem'
          }}>
            by Hachi wa Studios
          </div>

          <h1 style={{
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            fontWeight: 800,
            marginBottom: '1.5rem',
            lineHeight: 1.1,
            color: 'var(--text-primary)',
            minHeight: 'clamp(8rem, 15vw, 13rem)',
            whiteSpace: 'pre-wrap'
          }}>
            {typewriterText}
            <span style={{
              opacity: showCursor ? 1 : 0,
              transition: 'opacity 0.1s',
              color: 'var(--primary-500, #0066cc)'
            }}>
              |
            </span>
          </h1>

          <p style={{
            fontSize: 'clamp(1.125rem, 2vw, 1.375rem)',
            color: 'var(--text-secondary, #666)',
            marginBottom: '3rem',
            lineHeight: 1.6,
            maxWidth: '700px',
            margin: '0 auto 3rem'
          }}>
            A professional HTML + CSS + JavaScript framework combining technical systems with design sensibilities.
            Built for developers who value clarity, purpose, and craft.
          </p>

          <div style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
            marginBottom: '4rem'
          }}>
            <Link
              to="/docs"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '1rem 2rem',
                background: 'var(--primary-500, #0066cc)',
                color: 'white',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: 600,
                fontSize: '1rem',
                transition: 'transform 0.2s, box-shadow 0.2s',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
              }}
            >
              <Book size={20} />
              Get Started
            </Link>

            <Link
              to="/playground"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '1rem 2rem',
                background: 'transparent',
                border: '2px solid var(--border-subtle, #e5e5e5)',
                color: 'var(--text-primary)',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: 600,
                fontSize: '1rem',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--primary-500, #0066cc)';
                e.currentTarget.style.color = 'var(--primary-500, #0066cc)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-subtle, #e5e5e5)';
                e.currentTarget.style.color = 'var(--text-primary)';
              }}
            >
              <Play size={20} />
              Try Playground
            </Link>
          </div>

          {/* Stats */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '2rem',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            {[
              { number: '15', label: 'Themes' },
              { number: '800+', label: 'Utilities' },
              { number: '50+', label: 'Icons' },
              { number: '30KB', label: 'Min + Gzip' },
            ].map((stat, i) => (
              <div key={i}>
                <div style={{
                  fontSize: '2.5rem',
                  fontWeight: 800,
                  color: 'var(--primary-500, #0066cc)',
                  marginBottom: '0.25rem'
                }}>
                  {stat.number}
                </div>
                <div style={{
                  color: 'var(--text-secondary, #666)',
                  fontSize: '0.875rem',
                  fontWeight: 500
                }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Studio */}
      <section
        ref={aboutRef}
        data-section="about"
        style={{
          padding: '5rem 2rem',
          background: 'var(--bg-surface-secondary, #f1f1f1)',
          ...getAnimationStyle('about')
        }}
      >
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
            fontWeight: 700,
            textAlign: 'center',
            marginBottom: '2rem',
            color: 'var(--text-primary)'
          }}>
            About Hachi wa Studios
          </h2>

          <div style={{
            fontSize: '1.125rem',
            lineHeight: 1.8,
            color: 'var(--text-secondary, #666)',
            textAlign: 'center'
          }}>
            <p style={{ marginBottom: '1.5rem' }}>
              Hachi wa Studios is an independent multidisciplinary studio operating at the intersection of
              computer science and narrative design. We focus on structured creation, combining technical
              systems with storytelling sensibilities across multiple creative and digital domains.
            </p>

            <p style={{ marginBottom: '1.5rem' }}>
              Our work spans original intellectual property, interactive experiences, short-form visual media,
              and developer-focused software. By unifying engineering discipline with creative direction,
              we emphasize scalable workflows, experimentation, and long-term ecosystem building.
            </p>

            <p>
              We approach creation as both a technical and expressive practice, enabling us to adapt across
              mediums while maintaining a consistent design philosophy rooted in <strong>clarity</strong>, <strong>purpose</strong>, and <strong>craft</strong>.
            </p>
          </div>

          {/* Project Status Note */}
          <ProjectStatus />
        </div>
      </section>

      {/* Quick Start */}
      <section
        ref={quickStartRef}
        data-section="quickstart"
        style={{
          padding: '5rem 2rem',
          ...getAnimationStyle('quickstart')
        }}
      >
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{
              fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
              fontWeight: 700,
              marginBottom: '1rem',
              color: 'var(--text-primary)'
            }}>
              Quick Start
            </h2>
            <p style={{
              fontSize: '1.125rem',
              color: 'var(--text-secondary, #666)'
            }}>
              Choose your preferred installation method
            </p>
          </div>

          <div style={{
            display: 'grid',
            gap: '1.5rem',
            marginBottom: '3rem'
          }}>
            {quickStartSteps.map((step) => (
              <div
                key={step.id}
                style={{
                  background: 'var(--bg-surface, #fff)',
                  border: '1px solid var(--border-subtle, #e5e5e5)',
                  borderRadius: '12px',
                  padding: '2rem',
                  transition: 'all 0.2s'
                }}
              >
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: '1rem'
                }}>
                  <div>
                    <h3 style={{
                      fontSize: '1.25rem',
                      fontWeight: 600,
                      marginBottom: '0.5rem',
                      color: 'var(--text-primary)'
                    }}>
                      {step.title}
                    </h3>
                    <p style={{
                      fontSize: '0.875rem',
                      color: 'var(--text-secondary, #666)'
                    }}>
                      {step.description}
                    </p>
                  </div>
                </div>

                <div style={{
                  position: 'relative',
                  background: '#1e1e1e',
                  borderRadius: '8px',
                  padding: '1rem 3.5rem 1rem 1rem',
                  fontFamily: 'monospace',
                  fontSize: 'clamp(0.75rem, 2vw, 0.875rem)',
                  color: '#d4d4d4',
                  overflow: 'auto'
                }}>
                  <code style={{ display: 'block', whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
                    {step.command}
                  </code>

                  <button
                    onClick={() => copyToClipboard(step.command, step.id)}
                    style={{
                      position: 'absolute',
                      top: '0.75rem',
                      right: '0.75rem',
                      padding: '0.5rem',
                      background: copiedCommand === step.id ? 'var(--primary-500, #0066cc)' : 'rgba(255,255,255,0.1)',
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
                    onMouseEnter={(e) => {
                      if (copiedCommand !== step.id) {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (copiedCommand !== step.id) {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
                      }
                    }}
                  >
                    {copiedCommand === step.id ? (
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
              </div>
            ))}
          </div>

          {/* Next Steps */}
          <div style={{
            background: 'var(--bg-surface, #fff)',
            border: '1px solid var(--border-subtle, #e5e5e5)',
            borderRadius: '12px',
            padding: '2rem',
            textAlign: 'center'
          }}>
            <h3 style={{
              fontSize: '1.5rem',
              fontWeight: 700,
              marginBottom: '1rem',
              color: 'var(--text-primary)'
            }}>
              What's Next?
            </h3>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1.5rem',
              marginTop: '2rem'
            }}>
              <div>
                <div style={{
                  fontSize: '2rem',
                  fontWeight: 800,
                  color: 'var(--primary-500, #0066cc)',
                  marginBottom: '0.5rem'
                }}>
                  1
                </div>
                <h4 style={{
                  fontWeight: 600,
                  marginBottom: '0.5rem',
                  color: 'var(--text-primary)'
                }}>
                  Choose a Theme
                </h4>
                <p style={{
                  fontSize: '0.875rem',
                  color: 'var(--text-secondary, #666)'
                }}>
                  Add data-theme attribute to your HTML element
                </p>
              </div>

              <div>
                <div style={{
                  fontSize: '2rem',
                  fontWeight: 800,
                  color: 'var(--primary-500, #0066cc)',
                  marginBottom: '0.5rem'
                }}>
                  2
                </div>
                <h4 style={{
                  fontWeight: 600,
                  marginBottom: '0.5rem',
                  color: 'var(--text-primary)'
                }}>
                  Read the Docs
                </h4>
                <p style={{
                  fontSize: '0.875rem',
                  color: 'var(--text-secondary, #666)'
                }}>
                  Learn all utilities and features
                </p>
              </div>

              <div>
                <div style={{
                  fontSize: '2rem',
                  fontWeight: 800,
                  color: 'var(--primary-500, #0066cc)',
                  marginBottom: '0.5rem'
                }}>
                  3
                </div>
                <h4 style={{
                  fontWeight: 600,
                  marginBottom: '0.5rem',
                  color: 'var(--text-primary)'
                }}>
                  Start Building
                </h4>
                <p style={{
                  fontSize: '0.875rem',
                  color: 'var(--text-secondary, #666)'
                }}>
                  Use utility classes to create your UI
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section
        ref={featuresRef}
        data-section="features"
        style={{
          padding: '5rem 2rem',
          background: 'var(--bg-surface-secondary, #f1f1f1)',
          ...getAnimationStyle('features')
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
            fontWeight: 700,
            textAlign: 'center',
            marginBottom: '1rem',
            color: 'var(--text-primary)'
          }}>
            Everything You Need
          </h2>

          <p style={{
            textAlign: 'center',
            color: 'var(--text-secondary, #666)',
            marginBottom: '3rem',
            fontSize: '1.125rem',
            maxWidth: '700px',
            margin: '0 auto 3rem'
          }}>
            A complete toolkit for modern web development, designed for developers with 3+ months of experience
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2rem'
          }}>
            {features.map((feature, i) => {
              const IconComponent = feature.icon;
              return (
                <div
                  key={i}
                  style={{
                    background: 'var(--bg-surface, #fff)',
                    padding: '2rem',
                    borderRadius: '12px',
                    border: '1px solid var(--border-subtle, #e5e5e5)',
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
                  <div style={{ marginBottom: '1.5rem' }}>
                    <div style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: '12px',
                      background: 'var(--bg-surface-secondary, #f1f1f1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <IconComponent size={28} color="var(--primary-500, #0066cc)" />
                    </div>
                  </div>

                  <h3 style={{
                    fontSize: '1.25rem',
                    fontWeight: 600,
                    marginBottom: '0.75rem',
                    color: 'var(--text-primary)'
                  }}>
                    {feature.title}
                  </h3>

                  <p style={{
                    color: 'var(--text-secondary, #666)',
                    lineHeight: 1.6,
                    fontSize: '0.9375rem'
                  }}>
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        ref={ctaRef}
        data-section="cta"
        style={{
          padding: '5rem 2rem',
          textAlign: 'center',
          background: 'var(--bg-body)',
          ...getAnimationStyle('cta')
        }}
      >
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
            fontWeight: 700,
            marginBottom: '1.5rem',
            color: 'var(--text-primary)'
          }}>
            Ready to Build Something Amazing?
          </h2>

          <p style={{
            fontSize: '1.125rem',
            color: 'var(--text-secondary, #666)',
            marginBottom: '2.5rem',
            lineHeight: 1.6
          }}>
            Join developers worldwide using Web Foundation to create beautiful,
            responsive websites with clarity, purpose, and craft.
          </p>

          <div style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <Link
              to="/docs"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '1rem 2rem',
                background: 'var(--primary-500, #0066cc)',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: 600,
                transition: 'all 0.2s'
              }}
            >
              <Book size={20} />
              Read Documentation
            </Link>

            <Link
              to="/playground"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '1rem 2rem',
                background: 'transparent',
                border: '2px solid var(--border-subtle, #e5e5e5)',
                color: 'var(--text-primary)',
                textDecoration: 'none',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: 600,
                transition: 'all 0.2s'
              }}
            >
              <Play size={20} />
              Try Live Playground
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

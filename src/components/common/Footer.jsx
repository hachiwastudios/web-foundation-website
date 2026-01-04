import { Link } from 'react-router-dom';
import { Heart, Github, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const links = {
    product: [
      { to: '/docs', label: 'Documentation' },
      { to: '/playground', label: 'Playground' },
      { to: '/learn', label: 'Learn' },
      { to: '/changelog', label: 'Changelog' },
    ],
    community: [
      { to: '/contributions', label: 'Showcase' },
      { href: 'https://github.com/hachiwastudios/web-foundation', label: 'GitHub', external: true },
      { to: '/contact', label: 'Contact' },
    ],
  };

  return (
    <footer style={{
      borderTop: '1px solid var(--border-subtle, #e5e5e5)',
      background: 'var(--bg-surface, #fff)',
      padding: '3rem 2rem 2rem'
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Main Footer Content */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2rem',
          marginBottom: '2rem'
        }}>
          {/* Brand */}
          <div>
            <h3 style={{
              fontSize: '1.25rem',
              fontWeight: 700,
              marginBottom: '0.75rem',
              color: 'var(--text-primary)'
            }}>
              Web Foundation
            </h3>
            <p style={{
              fontSize: '0.875rem',
              color: 'var(--text-secondary, #666)',
              marginBottom: '1rem',
              lineHeight: 1.6
            }}>
              Professional web development framework by Hachi wa Studios
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a
                href="https://github.com/hachiwastudios/web-foundation"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: 'var(--text-secondary, #666)',
                  transition: 'color 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--primary-500, #0066cc)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary, #666)'}
              >
                <Github size={20} />
              </a>
              <a
                href="mailto:hachiwastudios@gmail.com"
                style={{
                  color: 'var(--text-secondary, #666)',
                  transition: 'color 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--primary-500, #0066cc)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary, #666)'}
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 style={{
              fontSize: '0.875rem',
              fontWeight: 600,
              marginBottom: '1rem',
              color: 'var(--text-primary)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              Product
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {links.product.map((link, i) => (
                <li key={i} style={{ marginBottom: '0.5rem' }}>
                  <Link
                    to={link.to}
                    style={{
                      color: 'var(--text-secondary, #666)',
                      textDecoration: 'none',
                      fontSize: '0.875rem',
                      transition: 'color 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--primary-500, #0066cc)'}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary, #666)'}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community Links */}
          <div>
            <h4 style={{
              fontSize: '0.875rem',
              fontWeight: 600,
              marginBottom: '1rem',
              color: 'var(--text-primary)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              Community
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {links.community.map((link, i) => (
                <li key={i} style={{ marginBottom: '0.5rem' }}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        color: 'var(--text-secondary, #666)',
                        textDecoration: 'none',
                        fontSize: '0.875rem',
                        transition: 'color 0.2s'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.color = 'var(--primary-500, #0066cc)'}
                      onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary, #666)'}
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      to={link.to}
                      style={{
                        color: 'var(--text-secondary, #666)',
                        textDecoration: 'none',
                        fontSize: '0.875rem',
                        transition: 'color 0.2s'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.color = 'var(--primary-500, #0066cc)'}
                      onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary, #666)'}
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Install */}
          <div>
            <h4 style={{
              fontSize: '0.875rem',
              fontWeight: 600,
              marginBottom: '1rem',
              color: 'var(--text-primary)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              Quick Start
            </h4>
            <div style={{
              background: '#1e1e1e',
              padding: '0.75rem',
              borderRadius: '6px',
              fontFamily: 'monospace',
              fontSize: '0.75rem',
              color: '#d4d4d4',
              overflow: 'auto'
            }}>
              <code style={{ whiteSpace: 'nowrap' }}>
                npx @hachiwastudios/web-foundation
              </code>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div style={{
          borderTop: '1px solid var(--border-subtle, #e5e5e5)',
          paddingTop: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <p style={{
            fontSize: '0.875rem',
            color: 'var(--text-secondary, #666)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            margin: 0,
            textAlign: 'center'
          }}>
            <span>&copy; {currentYear} Hachi wa Studios.</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              Built with <Heart size={14} fill="currentColor" color="var(--primary-500, #0066cc)" /> for developers
            </span>
          </p>
          <p style={{
            fontSize: '0.75rem',
            color: 'var(--text-tertiary, #999)',
            margin: 0
          }}>
            MIT License • Open Source
          </p>
        </div>
      </div>
    </footer>
  );
}

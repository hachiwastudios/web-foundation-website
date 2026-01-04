import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Code2, Github } from 'lucide-react';
import ThemeSwitcher from './ThemeSwitcher';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { to: '/docs', label: 'Documentation' },
    { to: '/playground', label: 'Playground' },
    { to: '/learn', label: 'Learn' },
    { to: '/changelog', label: 'Changelog' },
    { to: '/contributions', label: 'Showcase' },
    { to: '/contact', label: 'Contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      background: 'var(--bg-surface, #fff)',
      borderBottom: '1px solid var(--border-subtle, #e5e5e5)',
    }}>
      <nav style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '1rem 2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '2rem',
      }}>
        {/* Logo */}
        <Link to="/" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          textDecoration: 'none',
          color: 'inherit',
        }}>
          <div style={{
            width: '36px',
            height: '36px',
            background: 'var(--primary-500, #0066cc)',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Code2 size={20} color="white" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            <span style={{
              fontSize: '1.125rem',
              fontWeight: 700,
              color: 'var(--text-primary, #1a1a1a)',
              lineHeight: 1,
            }}>
              Web Foundation
            </span>
            <span style={{
              fontSize: '0.625rem',
              fontWeight: 500,
              color: 'var(--text-tertiary, #999)',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              lineHeight: 1,
              marginTop: '0.25rem',
            }}>
              by Hachi wa Studios
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div style={{
          display: 'none',
          alignItems: 'center',
          gap: '2rem',
          flex: 1,
          justifyContent: 'flex-end',
        }} className="desktop-nav">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                style={{
                  padding: '0.5rem 1rem',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  color: isActive(link.to) ? 'var(--primary-500, #0066cc)' : 'var(--text-secondary, #666)',
                  textDecoration: 'none',
                  borderRadius: '6px',
                  transition: 'all 0.2s',
                  position: 'relative',
                  background: isActive(link.to) ? 'var(--bg-surface-secondary, #f1f1f1)' : 'transparent',
                }}
                onMouseEnter={(e) => {
                  if (!isActive(link.to)) {
                    e.target.style.background = 'var(--bg-surface-secondary, #f1f1f1)';
                    e.target.style.color = 'var(--primary-500, #0066cc)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive(link.to)) {
                    e.target.style.background = 'transparent';
                    e.target.style.color = 'var(--text-secondary, #666)';
                  }
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <ThemeSwitcher />

          <a
            href="https://github.com/hachiwastudios/web-foundation"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.5rem 1rem',
              background: 'var(--primary-500, #0066cc)',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '6px',
              fontSize: '0.875rem',
              fontWeight: 600,
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-1px)';
              e.target.style.opacity = '0.9';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.opacity = '1';
            }}
          >
            <Github size={16} />
            <span>GitHub</span>
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            display: 'none',
            padding: '0.5rem',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--text-primary, #1a1a1a)',
          }}
          className="mobile-menu-btn"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div style={{
          display: 'none',
          background: 'var(--bg-surface, #fff)',
          borderTop: '1px solid var(--border-subtle, #e5e5e5)',
          padding: '1rem',
        }} className="mobile-menu">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  padding: '0.75rem 1rem',
                  fontSize: '1rem',
                  fontWeight: 500,
                  color: isActive(link.to) ? 'var(--primary-500, #0066cc)' : 'var(--text-primary, #1a1a1a)',
                  textDecoration: 'none',
                  borderRadius: '6px',
                  background: isActive(link.to) ? 'var(--bg-surface-secondary, #f1f1f1)' : 'transparent',
                }}
              >
                {link.label}
              </Link>
            ))}

            <div style={{ padding: '0.5rem 0', borderTop: '1px solid var(--border-subtle, #e5e5e5)', marginTop: '0.5rem', paddingTop: '1rem' }}>
              <ThemeSwitcher />
            </div>

            <a
              href="https://github.com/hachiwastudios/web-foundation"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                padding: '0.75rem 1rem',
                background: 'var(--primary-500, #0066cc)',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '6px',
                fontSize: '1rem',
                fontWeight: 600,
                marginTop: '0.5rem',
              }}
            >
              <Github size={20} />
              <span>View on GitHub</span>
            </a>
          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 768px) {
          .desktop-nav {
            display: flex !important;
          }
          .mobile-menu-btn {
            display: none !important;
          }
          .mobile-menu {
            display: none !important;
          }
        }

        @media (max-width: 767px) {
          .mobile-menu-btn {
            display: block !important;
          }
          .mobile-menu {
            display: block !important;
          }
        }
      `}</style>
    </header>
  );
}

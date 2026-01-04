import { Helmet } from 'react-helmet-async';
import { Mail, Github, Globe, MessageCircle, Bug, Lightbulb, HelpCircle, Book } from 'lucide-react';

export default function Contact() {

  return (
    <>
      <Helmet>
        <title>Contact - Web Foundation</title>
        <meta name="description" content="Get in touch with Hachi wa Studios" />
      </Helmet>

      {/* Hero */}
      <section style={{
        padding: '5rem 2rem',
        textAlign: 'center',
        background: 'var(--primary-500, #0066cc)',
        color: 'white',
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '1rem' }}>Get in Touch</h1>
          <p style={{ fontSize: '1.25rem', opacity: 0.9 }}>
            Have questions? We're here to help!
          </p>
        </div>
      </section>

      {/* Contact Options */}
      <section style={{ padding: '4rem 2rem', background: 'var(--bg-surface-secondary, #f1f1f1)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 700, textAlign: 'center', marginBottom: '3rem' }}>
            Contact Options
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
          }}>
            {/* Email */}
            <div style={{
              background: 'var(--bg-surface, #fff)',
              padding: '2rem',
              borderRadius: '12px',
              border: '1px solid var(--border-subtle, #e5e5e5)',
              textAlign: 'center',
            }}>
              <div style={{
                width: '64px',
                height: '64px',
                background: 'var(--primary-500, #0066cc)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.5rem',
              }}>
                <Mail size={28} color="white" />
              </div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '0.75rem' }}>Email</h3>
              <p style={{ color: 'var(--text-secondary, #666)', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
                Send us an email for general inquiries
              </p>
              <a
                href="mailto:hachiwastudios@gmail.com"
                style={{
                  display: 'inline-block',
                  padding: '0.75rem 1.5rem',
                  background: 'var(--primary-500, #0066cc)',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '8px',
                  fontWeight: 600,
                }}
              >
                hachiwastudios@gmail.com
              </a>
            </div>

            {/* GitHub */}
            <div style={{
              background: 'var(--bg-surface, #fff)',
              padding: '2rem',
              borderRadius: '12px',
              border: '1px solid var(--border-subtle, #e5e5e5)',
              textAlign: 'center',
            }}>
              <div style={{
                width: '64px',
                height: '64px',
                background: '#333',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.5rem',
              }}>
                <Github size={28} color="white" />
              </div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '0.75rem' }}>GitHub</h3>
              <p style={{ color: 'var(--text-secondary, #666)', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
                Report bugs and request features
              </p>
              <a
                href="https://github.com/hachiwastudios/web-foundation"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-block',
                  padding: '0.75rem 1.5rem',
                  background: '#333',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '8px',
                  fontWeight: 600,
                }}
              >
                Visit Repository
              </a>
            </div>

            {/* Website */}
            <div style={{
              background: 'var(--bg-surface, #fff)',
              padding: '2rem',
              borderRadius: '12px',
              border: '1px solid var(--border-subtle, #e5e5e5)',
              textAlign: 'center',
            }}>
              <div style={{
                width: '64px',
                height: '64px',
                background: 'var(--accent-500, #00cc99)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.5rem',
              }}>
                <Globe size={28} color="white" />
              </div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '0.75rem' }}>Website</h3>
              <p style={{ color: 'var(--text-secondary, #666)', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
                Visit our main website
              </p>
              <a
                href="https://hachiwastudios.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-block',
                  padding: '0.75rem 1.5rem',
                  background: 'var(--accent-500, #00cc99)',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '8px',
                  fontWeight: 600,
                }}
              >
                Visit Site
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Support Channels */}
      <section style={{ padding: '4rem 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 700, textAlign: 'center', marginBottom: '3rem' }}>
            Support Channels
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
          }}>
            <div style={{
              background: 'var(--bg-surface, #fff)',
              padding: '1.5rem',
              borderRadius: '12px',
              border: '1px solid var(--border-subtle, #e5e5e5)',
              display: 'flex',
              gap: '1rem',
            }}>
              <div style={{
                width: '48px',
                height: '48px',
                background: 'var(--bg-surface-secondary, #f1f1f1)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}>
                <Bug size={24} color="var(--primary-500, #0066cc)" />
              </div>
              <div>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.5rem' }}>Bug Reports</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary, #666)' }}>
                  Found a bug? Report it on GitHub Issues
                </p>
              </div>
            </div>

            <div style={{
              background: 'var(--bg-surface, #fff)',
              padding: '1.5rem',
              borderRadius: '12px',
              border: '1px solid var(--border-subtle, #e5e5e5)',
              display: 'flex',
              gap: '1rem',
            }}>
              <div style={{
                width: '48px',
                height: '48px',
                background: 'var(--bg-surface-secondary, #f1f1f1)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}>
                <Lightbulb size={24} color="var(--primary-500, #0066cc)" />
              </div>
              <div>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.5rem' }}>Feature Requests</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary, #666)' }}>
                  Have an idea? Share it on GitHub Discussions
                </p>
              </div>
            </div>

            <div style={{
              background: 'var(--bg-surface, #fff)',
              padding: '1.5rem',
              borderRadius: '12px',
              border: '1px solid var(--border-subtle, #e5e5e5)',
              display: 'flex',
              gap: '1rem',
            }}>
              <div style={{
                width: '48px',
                height: '48px',
                background: 'var(--bg-surface-secondary, #f1f1f1)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}>
                <HelpCircle size={24} color="var(--primary-500, #0066cc)" />
              </div>
              <div>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.5rem' }}>General Questions</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary, #666)' }}>
                  Send us an email for general inquiries
                </p>
              </div>
            </div>

            <div style={{
              background: 'var(--bg-surface, #fff)',
              padding: '1.5rem',
              borderRadius: '12px',
              border: '1px solid var(--border-subtle, #e5e5e5)',
              display: 'flex',
              gap: '1rem',
            }}>
              <div style={{
                width: '48px',
                height: '48px',
                background: 'var(--bg-surface-secondary, #f1f1f1)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}>
                <Book size={24} color="var(--primary-500, #0066cc)" />
              </div>
              <div>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.5rem' }}>Documentation</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary, #666)' }}>
                  Check our comprehensive docs first
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Note */}
      <section style={{ padding: '4rem 2rem', background: 'var(--bg-surface-secondary, #f1f1f1)' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>
            Have Questions?
          </h2>
          <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary, #666)', marginBottom: '2rem' }}>
            Click the Hachi wa AI chatbot icon in the bottom-right corner for instant answers to frequently asked questions!
          </p>
          <div style={{
            padding: '2rem',
            background: 'var(--bg-surface, #fff)',
            borderRadius: '12px',
            border: '1px solid var(--border-subtle, #e5e5e5)',
            display: 'inline-block'
          }}>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary, #666)', margin: 0 }}>
              Our AI assistant can help with installation, features, troubleshooting, and more.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '5rem 2rem', textAlign: 'center' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>Ready to Get Started?</h2>
          <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary, #666)', marginBottom: '2rem' }}>
            Explore our documentation and start building amazing projects
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href="/docs"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.875rem 1.75rem',
                background: 'var(--primary-500, #0066cc)',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: 600,
              }}
            >
              <Book size={20} />
              View Documentation
            </a>
            <a
              href="https://github.com/hachiwastudios/web-foundation"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.875rem 1.75rem',
                background: 'transparent',
                color: 'var(--text-primary, #1a1a1a)',
                textDecoration: 'none',
                border: '2px solid var(--border-subtle, #e5e5e5)',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: 600,
              }}
            >
              <Github size={20} />
              GitHub
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

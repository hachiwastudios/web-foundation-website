import { Info, Rocket, Users, Wrench } from 'lucide-react';

export default function ProjectStatus() {
  return (
    <div style={{
      padding: '2rem',
      background: 'linear-gradient(135deg, rgba(0, 102, 204, 0.05) 0%, rgba(0, 204, 153, 0.05) 100%)',
      border: '1px solid var(--border-subtle, #e5e5e5)',
      borderLeft: '4px solid var(--primary-500, #0066cc)',
      borderRadius: '12px',
      margin: '2rem 0'
    }}>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
        <div style={{
          background: 'var(--primary-500, #0066cc)',
          borderRadius: '50%',
          padding: '0.75rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <Info size={24} color="white" />
        </div>
        <div style={{ flex: 1 }}>
          <h3 style={{
            fontSize: '1.25rem',
            fontWeight: 700,
            marginBottom: '0.5rem',
            color: 'var(--text-primary)'
          }}>
            Early Development Notice
          </h3>
          <p style={{
            fontSize: '0.9375rem',
            lineHeight: 1.7,
            color: 'var(--text-secondary, #666)',
            marginBottom: '1rem'
          }}>
            Web Foundation is currently in its initial release phase. While functional and ready to use,
            this is just the beginning of our journey. The package may contain bugs, glitches, and areas for
            improvement in UI/UX, features, and documentation.
          </p>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '1rem',
        marginBottom: '1.5rem'
      }}>
        <div style={{
          background: 'var(--bg-surface, #fff)',
          padding: '1rem',
          borderRadius: '8px',
          display: 'flex',
          gap: '0.75rem',
          alignItems: 'flex-start'
        }}>
          <Wrench size={20} color="var(--primary-500, #0066cc)" style={{ flexShrink: 0, marginTop: '0.125rem' }} />
          <div>
            <h4 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem', color: 'var(--text-primary)' }}>
              Actively Developing
            </h4>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary, #666)', margin: 0, lineHeight: 1.5 }}>
              We're continuously working on improvements, bug fixes, and new features
            </p>
          </div>
        </div>

        <div style={{
          background: 'var(--bg-surface, #fff)',
          padding: '1rem',
          borderRadius: '8px',
          display: 'flex',
          gap: '0.75rem',
          alignItems: 'flex-start'
        }}>
          <Users size={20} color="var(--accent-500, #00cc99)" style={{ flexShrink: 0, marginTop: '0.125rem' }} />
          <div>
            <h4 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem', color: 'var(--text-primary)' }}>
              Community Driven
            </h4>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary, #666)', margin: 0, lineHeight: 1.5 }}>
              Your feedback, suggestions, and contributions help shape the future
            </p>
          </div>
        </div>

        <div style={{
          background: 'var(--bg-surface, #fff)',
          padding: '1rem',
          borderRadius: '8px',
          display: 'flex',
          gap: '0.75rem',
          alignItems: 'flex-start'
        }}>
          <Rocket size={20} color="var(--warning-500, #ff9500)" style={{ flexShrink: 0, marginTop: '0.125rem' }} />
          <div>
            <h4 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem', color: 'var(--text-primary)' }}>
              Version 2.0 Coming
            </h4>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary, #666)', margin: 0, lineHeight: 1.5 }}>
              Revolutionary update with React support, advanced components, and more
            </p>
          </div>
        </div>
      </div>

      <div style={{
        background: 'var(--bg-surface, #fff)',
        padding: '1.5rem',
        borderRadius: '8px',
        border: '1px dashed var(--border-subtle, #e5e5e5)'
      }}>
        <h4 style={{
          fontSize: '1rem',
          fontWeight: 600,
          marginBottom: '0.75rem',
          color: 'var(--text-primary)'
        }}>
          What's Planned for the Future:
        </h4>
        <ul style={{
          margin: 0,
          paddingLeft: '1.5rem',
          color: 'var(--text-secondary, #666)',
          fontSize: '0.875rem',
          lineHeight: 1.8
        }}>
          <li><strong>React Integration:</strong> Dedicated React package for seamless component integration</li>
          <li><strong>Advanced JavaScript Utilities:</strong> Enhanced validation, animations, and interactions</li>
          <li><strong>Drag-and-Drop Components:</strong> Visual component builder with code export</li>
          <li><strong>More Themes & Customization:</strong> Expanded theme library and customization tools</li>
          <li><strong>Improved Documentation:</strong> Video tutorials, interactive examples, and better guides</li>
          <li><strong>Component Library:</strong> Pre-built, production-ready components (better than Bootstrap!)</li>
        </ul>
      </div>

      <div style={{
        marginTop: '1.5rem',
        padding: '1rem',
        background: 'var(--bg-surface, #fff)',
        borderRadius: '8px',
        textAlign: 'center'
      }}>
        <p style={{
          margin: 0,
          fontSize: '0.875rem',
          color: 'var(--text-secondary, #666)',
          lineHeight: 1.6
        }}>
          <strong>Our Mission:</strong> Make web development accessible to beginners and non-technical users,
          empowering them to build complete portfolios and projects by writing minimal but real code—not relying on AI.
          <br />
          <span style={{ marginTop: '0.5rem', display: 'inline-block', fontSize: '0.8125rem', fontStyle: 'italic' }}>
            This is a months-long project that needs your support, ideas, and feedback to grow!
          </span>
        </p>
      </div>
    </div>
  );
}

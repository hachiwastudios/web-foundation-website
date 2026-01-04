import { Helmet } from 'react-helmet-async';
import { Sparkles, Rocket, Bug, AlertTriangle } from 'lucide-react';

export default function Changelog() {
  const versions = [
    {
      version: '1.0.0',
      date: '2026-01-04',
      type: 'major',
      status: 'current',
      changes: {
        features: [
          '15 professional themes with real color theory',
          '800+ CSS utility classes',
          '50+ SVG icons with sizing and coloring utilities',
          '20+ JavaScript utilities',
          'Custom value support (e.g., text-[38px])',
          'Full VS Code Intellisense',
          'Zero build tools required',
        ],
        improvements: [
          'Optimized CSS bundle size',
          'Improved animation performance',
          'Better mobile responsiveness',
        ],
        bugFixes: [],
        breaking: [],
      },
    },
  ];

  return (
    <>
      <Helmet>
        <title>Changelog - Web Foundation</title>
        <meta name="description" content="Version history and release notes for Web Foundation" />
      </Helmet>

      {/* Hero */}
      <section className="py-20 text-center bg-surface-secondary">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-bold mb-6">Changelog</h1>
          <p className="text-xl text-secondary max-w-2xl mx-auto">
            Track all updates, improvements, and new features
          </p>
        </div>
      </section>

      {/* Version Timeline */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          {versions.map((v, i) => (
            <div key={i} className="mb-12">
              {/* Version Header */}
              <div className="flex items-center gap-4 mb-6">
                <div
                  style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    background: v.status === 'current' ? '#10b981' : '#d1d5db',
                  }}
                />
                <h2 className="text-3xl font-bold">v{v.version}</h2>
                <span
                  style={{
                    padding: '0.25rem 0.75rem',
                    borderRadius: '9999px',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    background: v.status === 'current' ? '#d1fae5' : '#f3f4f6',
                    color: v.status === 'current' ? '#047857' : '#6b7280',
                    textTransform: 'uppercase',
                  }}
                >
                  {v.status}
                </span>
                <span className="text-secondary">{new Date(v.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
              </div>

              {/* Changes */}
              <div className="card p-8" style={{ borderLeft: '4px solid var(--primary-500, #0066cc)' }}>
                {/* Features */}
                {v.changes.features.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-xl font-semibold mb-3" style={{ color: '#10b981', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Sparkles size={20} /> New Features
                    </h3>
                    <ul style={{ paddingLeft: '1.5rem' }}>
                      {v.changes.features.map((feature, j) => (
                        <li key={j} className="mb-2 text-secondary">
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Improvements */}
                {v.changes.improvements.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-xl font-semibold mb-3" style={{ color: '#3b82f6', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Rocket size={20} /> Improvements
                    </h3>
                    <ul style={{ paddingLeft: '1.5rem' }}>
                      {v.changes.improvements.map((improvement, j) => (
                        <li key={j} className="mb-2 text-secondary">
                          {improvement}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Bug Fixes */}
                {v.changes.bugFixes.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-xl font-semibold mb-3" style={{ color: '#f59e0b', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Bug size={20} /> Bug Fixes
                    </h3>
                    <ul style={{ paddingLeft: '1.5rem' }}>
                      {v.changes.bugFixes.map((fix, j) => (
                        <li key={j} className="mb-2 text-secondary">
                          {fix}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Breaking Changes */}
                {v.changes.breaking.length > 0 && (
                  <div>
                    <h3 className="text-xl font-semibold mb-3" style={{ color: '#ef4444', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <AlertTriangle size={20} /> Breaking Changes
                    </h3>
                    <ul style={{ paddingLeft: '1.5rem' }}>
                      {v.changes.breaking.map((change, j) => (
                        <li key={j} className="mb-2 text-secondary">
                          {change}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Future Updates */}
          <div className="text-center p-8 bg-surface-secondary" style={{ borderRadius: '12px' }}>
            <h3 className="text-2xl font-bold mb-4">More Updates Coming Soon!</h3>
            <p className="text-secondary mb-6">
              We release monthly updates with new features, improvements, and bug fixes.
            </p>
            <a
              href="https://github.com/hachiwastudios/web-foundation"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Watch on GitHub
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

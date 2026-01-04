import { Helmet } from 'react-helmet-async';
import { useState } from 'react';
import { ExternalLink, Github, Filter, Palette } from 'lucide-react';
import { showcases, categories } from '../data/showcase-data';

export default function Contributions() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredShowcases = selectedCategory === 'All'
    ? showcases
    : showcases.filter(s => s.category === selectedCategory);

  return (
    <>
      <Helmet>
        <title>Showcase - Web Foundation</title>
        <meta name="description" content="Community projects built with Web Foundation" />
      </Helmet>

      {/* Hero */}
      <section style={{
        padding: '5rem 2rem',
        textAlign: 'center',
        background: 'var(--primary-500, #0066cc)',
        color: 'white',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 700, marginBottom: '1rem' }}>
            Community Showcase
          </h1>
          <p style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', marginBottom: '0', opacity: 0.9 }}>
            Discover amazing projects built by developers like you
          </p>
        </div>
      </section>

      {/* Categories Filter */}
      <section style={{
        padding: '2rem',
        background: 'var(--bg-surface, #fff)',
        borderBottom: '1px solid var(--border-subtle, #e5e5e5)',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <Filter size={20} color="var(--text-secondary, #666)" />
            <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary, #666)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Filter by Category
            </span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '9999px',
                  border: 'none',
                  fontWeight: 500,
                  cursor: 'pointer',
                  background: selectedCategory === cat ? 'var(--primary-500, #0066cc)' : 'var(--bg-surface-secondary, #f1f1f1)',
                  color: selectedCategory === cat ? 'white' : 'var(--text-secondary, #666)',
                  transition: 'all 0.2s',
                  fontSize: '0.875rem',
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Showcases Grid */}
      <section style={{ padding: '4rem 2rem', background: 'var(--bg-surface-secondary, #f1f1f1)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {filteredShowcases.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '4rem 2rem',
              background: 'var(--bg-surface, #fff)',
              borderRadius: '12px',
              border: '2px dashed var(--border-subtle, #e5e5e5)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
                <Palette size={48} color="var(--primary-500, #0066cc)" />
              </div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                No showcases yet
              </h3>
              <p style={{ color: 'var(--text-secondary, #666)', marginBottom: '0' }}>
                Projects built with Web Foundation will be featured here soon!
              </p>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '2rem',
            }}>
              {filteredShowcases.map((showcase) => (
                <div
                  key={showcase.id}
                  style={{
                    background: 'var(--bg-surface, #fff)',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    border: '1px solid var(--border-subtle, #e5e5e5)',
                    transition: 'all 0.3s',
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
                  {/* Placeholder Image */}
                  <div style={{
                    height: '220px',
                    background: 'var(--primary-500, #0066cc)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '1.5rem',
                    fontWeight: 700,
                  }}>
                    {showcase.title}
                  </div>

                  <div style={{ padding: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                      <span style={{
                        padding: '0.25rem 0.75rem',
                        borderRadius: '9999px',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        background: 'var(--bg-surface-secondary, #f1f1f1)',
                        textTransform: 'capitalize',
                      }}>
                        {showcase.theme}
                      </span>
                      <span style={{ fontSize: '0.875rem', color: 'var(--text-tertiary, #999)' }}>
                        {showcase.category}
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                      {showcase.title}
                    </h3>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary, #666)', marginBottom: '1rem' }}>
                      {showcase.description}
                    </p>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Github size={16} color="var(--text-tertiary, #999)" />
                        <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary, #666)' }}>
                          {showcase.author}
                        </span>
                      </div>
                      <a
                        href={showcase.url}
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
                        }}
                      >
                        View
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

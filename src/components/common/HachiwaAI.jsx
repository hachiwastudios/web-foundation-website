import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Search, ChevronDown, ChevronUp } from 'lucide-react';
import { faqData, faqCategories } from '../../data/faq-data';

export default function HachiwaAI() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFaq, setExpandedFaq] = useState(null);
  const chatRef = useRef(null);

  // Filter FAQs based on category and search
  const filteredFaqs = faqData.filter(faq => {
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    const matchesSearch = searchQuery === '' ||
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (chatRef.current && !chatRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div ref={chatRef} style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 2000 }}>
      {/* Chat Window */}
      {isOpen && (
        <div style={{
          position: 'absolute',
          bottom: '5rem',
          right: 0,
          width: 'min(400px, calc(100vw - 2rem))',
          maxHeight: '600px',
          background: 'var(--bg-surface, #fff)',
          borderRadius: '16px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          border: '1px solid var(--border-subtle, #e5e5e5)'
        }}>
          {/* Header */}
          <div style={{
            background: 'linear-gradient(135deg, var(--primary-500, #0066cc) 0%, var(--accent-500, #00cc99) 100%)',
            color: 'white',
            padding: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem', margin: 0 }}>
                Hachi wa AI
              </h3>
              <p style={{ fontSize: '0.75rem', opacity: 0.9, margin: 0 }}>
                Your Web Foundation Assistant
              </p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              style={{
                background: 'rgba(255,255,255,0.2)',
                border: 'none',
                borderRadius: '50%',
                width: '32px',
                height: '32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'background 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.3)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
            >
              <X size={18} />
            </button>
          </div>

          {/* Search */}
          <div style={{ padding: '1rem', borderBottom: '1px solid var(--border-subtle, #e5e5e5)' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'var(--bg-surface-secondary, #f1f1f1)',
              padding: '0.75rem',
              borderRadius: '8px'
            }}>
              <Search size={18} color="var(--text-secondary, #666)" />
              <input
                type="text"
                placeholder="Search FAQs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  flex: 1,
                  border: 'none',
                  background: 'transparent',
                  outline: 'none',
                  fontSize: '0.875rem',
                  color: 'var(--text-primary)'
                }}
              />
            </div>
          </div>

          {/* Category Filter */}
          <div style={{
            padding: '1rem',
            borderBottom: '1px solid var(--border-subtle, #e5e5e5)',
            display: 'flex',
            gap: '0.5rem',
            overflowX: 'auto'
          }}>
            {faqCategories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '0.4rem 0.75rem',
                  borderRadius: '9999px',
                  border: 'none',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  background: selectedCategory === cat ? 'var(--primary-500, #0066cc)' : 'var(--bg-surface-secondary, #f1f1f1)',
                  color: selectedCategory === cat ? 'white' : 'var(--text-secondary, #666)',
                  transition: 'all 0.2s'
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* FAQ List */}
          <div style={{
            flex: 1,
            overflowY: 'auto',
            padding: '1rem'
          }}>
            {filteredFaqs.length === 0 ? (
              <div style={{
                textAlign: 'center',
                padding: '2rem',
                color: 'var(--text-secondary, #666)'
              }}>
                <p style={{ fontSize: '0.875rem' }}>
                  No FAQs found matching your search.
                </p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {filteredFaqs.map((faq) => (
                  <div
                    key={faq.id}
                    style={{
                      border: '1px solid var(--border-subtle, #e5e5e5)',
                      borderRadius: '8px',
                      overflow: 'hidden'
                    }}
                  >
                    <button
                      onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        background: expandedFaq === faq.id ? 'var(--bg-surface-secondary, #f1f1f1)' : 'transparent',
                        border: 'none',
                        textAlign: 'left',
                        cursor: 'pointer',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '0.5rem',
                        transition: 'background 0.2s'
                      }}
                    >
                      <span style={{
                        fontSize: '0.875rem',
                        fontWeight: 600,
                        color: 'var(--text-primary)',
                        flex: 1
                      }}>
                        {faq.question}
                      </span>
                      {expandedFaq === faq.id ? (
                        <ChevronUp size={16} color="var(--primary-500, #0066cc)" />
                      ) : (
                        <ChevronDown size={16} color="var(--text-secondary, #666)" />
                      )}
                    </button>

                    {expandedFaq === faq.id && (
                      <div style={{
                        padding: '0.75rem',
                        borderTop: '1px solid var(--border-subtle, #e5e5e5)',
                        background: 'var(--bg-body)',
                        fontSize: '0.8125rem',
                        lineHeight: 1.6,
                        color: 'var(--text-secondary, #666)',
                        whiteSpace: 'pre-wrap'
                      }}>
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div style={{
            padding: '0.75rem 1rem',
            borderTop: '1px solid var(--border-subtle, #e5e5e5)',
            background: 'var(--bg-surface-secondary, #f1f1f1)',
            textAlign: 'center'
          }}>
            <p style={{
              fontSize: '0.75rem',
              color: 'var(--text-tertiary, #999)',
              margin: 0
            }}>
              Can't find what you're looking for?{' '}
              <a
                href="/contact"
                style={{
                  color: 'var(--primary-500, #0066cc)',
                  textDecoration: 'none',
                  fontWeight: 600
                }}
              >
                Contact us
              </a>
            </p>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--primary-500, #0066cc) 0%, var(--accent-500, #00cc99) 100%)',
          border: 'none',
          color: 'white',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 20px rgba(0, 102, 204, 0.4)',
          transition: 'all 0.3s',
          position: 'relative'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.1)';
          e.currentTarget.style.boxShadow = '0 6px 30px rgba(0, 102, 204, 0.6)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 102, 204, 0.4)';
        }}
      >
        {isOpen ? <X size={28} /> : <MessageCircle size={28} />}

        {/* Pulse animation ring */}
        {!isOpen && (
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            borderRadius: '50%',
            border: '2px solid var(--primary-500, #0066cc)',
            animation: 'pulse 2s infinite'
          }} />
        )}
      </button>

      <style>{`
        @keyframes pulse {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          100% {
            transform: scale(1.3);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}

import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Search, ChevronDown, ChevronUp, Minimize2 } from 'lucide-react';
import { faqData, faqCategories } from '../../data/faq-data';

export default function HachiwaAI() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [isMinimized, setIsMinimized] = useState(false);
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

  // Reset minimized state when closing
  useEffect(() => {
    if (!isOpen) {
      setIsMinimized(false);
      setExpandedFaq(null);
    }
  }, [isOpen]);

  return (
    <div ref={chatRef} className="hachiwa-ai-container">
      {/* Chat Window */}
      {isOpen && (
        <div className={`hachiwa-ai-window ${isMinimized ? 'minimized' : ''}`}>
          {/* Header */}
          <div className="hachiwa-ai-header">
            <div>
              <h3 className="hachiwa-ai-title">Hachi wa AI</h3>
              <p className="hachiwa-ai-subtitle">Your Web Foundation Assistant</p>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="hachiwa-ai-icon-btn"
                title={isMinimized ? "Expand" : "Minimize"}
              >
                <Minimize2 size={16} />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="hachiwa-ai-icon-btn"
                title="Close"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Search */}
              <div className="hachiwa-ai-search">
                <div className="hachiwa-ai-search-box">
                  <Search size={16} />
                  <input
                    type="text"
                    placeholder="Search FAQs..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        padding: '0.25rem',
                        display: 'flex',
                        alignItems: 'center',
                        color: 'var(--text-tertiary, #999)'
                      }}
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>
              </div>

              {/* Category Filter */}
              <div className="hachiwa-ai-categories">
                {faqCategories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`hachiwa-ai-category-btn ${selectedCategory === cat ? 'active' : ''}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* FAQ List */}
              <div className="hachiwa-ai-content">
                {filteredFaqs.length === 0 ? (
                  <div className="hachiwa-ai-empty">
                    <p>No FAQs found matching your search.</p>
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedCategory('All');
                      }}
                      style={{
                        marginTop: '1rem',
                        padding: '0.5rem 1rem',
                        background: 'var(--primary-500, #0066cc)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        fontSize: '0.875rem',
                        fontWeight: 600,
                        cursor: 'pointer'
                      }}
                    >
                      Clear Filters
                    </button>
                  </div>
                ) : (
                  <div className="hachiwa-ai-faq-list">
                    {filteredFaqs.map((faq) => (
                      <div key={faq.id} className="hachiwa-ai-faq-item">
                        <button
                          onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
                          className="hachiwa-ai-faq-question"
                        >
                          <span>{faq.question}</span>
                          {expandedFaq === faq.id ? (
                            <ChevronUp size={16} />
                          ) : (
                            <ChevronDown size={16} />
                          )}
                        </button>

                        {expandedFaq === faq.id && (
                          <div className="hachiwa-ai-faq-answer">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="hachiwa-ai-footer">
                <p>
                  Need more help?{' '}
                  <a href="/contact">Contact us</a>
                </p>
              </div>
            </>
          )}
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="hachiwa-ai-btn"
        title="Open Hachi wa AI"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
        {!isOpen && <div className="hachiwa-ai-pulse" />}
      </button>

      <style>{`
        .hachiwa-ai-container {
          position: fixed;
          bottom: 1rem;
          right: 1rem;
          z-index: 2000;
        }

        .hachiwa-ai-window {
          position: absolute;
          bottom: 4.5rem;
          right: 0;
          width: 380px;
          max-width: calc(100vw - 2rem);
          height: 600px;
          max-height: calc(100vh - 8rem);
          background: var(--bg-surface, #fff);
          border-radius: 16px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          border: 1px solid var(--border-subtle, #e5e5e5);
          animation: slideUp 0.3s ease-out;
        }

        .hachiwa-ai-window.minimized {
          height: auto;
          max-height: none;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .hachiwa-ai-header {
          background: linear-gradient(135deg, var(--primary-500, #0066cc) 0%, var(--accent-500, #00cc99) 100%);
          color: white;
          padding: 1rem 1.25rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-shrink: 0;
        }

        .hachiwa-ai-title {
          font-size: 1.125rem;
          font-weight: 700;
          margin: 0 0 0.125rem 0;
        }

        .hachiwa-ai-subtitle {
          font-size: 0.75rem;
          opacity: 0.9;
          margin: 0;
        }

        .hachiwa-ai-icon-btn {
          background: rgba(255,255,255,0.2);
          border: none;
          border-radius: 6px;
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.2s;
          color: white;
        }

        .hachiwa-ai-icon-btn:hover {
          background: rgba(255,255,255,0.3);
        }

        .hachiwa-ai-search {
          padding: 1rem;
          border-bottom: 1px solid var(--border-subtle, #e5e5e5);
          flex-shrink: 0;
        }

        .hachiwa-ai-search-box {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: var(--bg-surface-secondary, #f1f1f1);
          padding: 0.625rem 0.875rem;
          border-radius: 8px;
          color: var(--text-secondary, #666);
        }

        .hachiwa-ai-search-box input {
          flex: 1;
          border: none;
          background: transparent;
          outline: none;
          font-size: 0.875rem;
          color: var(--text-primary);
        }

        .hachiwa-ai-categories {
          padding: 0.75rem 1rem;
          border-bottom: 1px solid var(--border-subtle, #e5e5e5);
          display: flex;
          gap: 0.5rem;
          overflow-x: auto;
          flex-shrink: 0;
        }

        .hachiwa-ai-categories::-webkit-scrollbar {
          height: 4px;
        }

        .hachiwa-ai-categories::-webkit-scrollbar-thumb {
          background: var(--border-subtle, #e5e5e5);
          border-radius: 2px;
        }

        .hachiwa-ai-category-btn {
          padding: 0.375rem 0.875rem;
          border-radius: 9999px;
          border: none;
          font-size: 0.75rem;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
          background: var(--bg-surface-secondary, #f1f1f1);
          color: var(--text-secondary, #666);
          transition: all 0.2s;
        }

        .hachiwa-ai-category-btn.active {
          background: var(--primary-500, #0066cc);
          color: white;
        }

        .hachiwa-ai-category-btn:hover:not(.active) {
          background: var(--border-subtle, #e5e5e5);
        }

        .hachiwa-ai-content {
          flex: 1;
          overflow-y: auto;
          padding: 1rem;
          min-height: 0;
        }

        .hachiwa-ai-content::-webkit-scrollbar {
          width: 8px;
        }

        .hachiwa-ai-content::-webkit-scrollbar-thumb {
          background: var(--border-subtle, #e5e5e5);
          border-radius: 4px;
        }

        .hachiwa-ai-empty {
          text-align: center;
          padding: 3rem 1rem;
          color: var(--text-secondary, #666);
          font-size: 0.875rem;
        }

        .hachiwa-ai-faq-list {
          display: flex;
          flex-direction: column;
          gap: 0.625rem;
        }

        .hachiwa-ai-faq-item {
          border: 1px solid var(--border-subtle, #e5e5e5);
          border-radius: 8px;
          overflow: hidden;
          background: var(--bg-surface, #fff);
        }

        .hachiwa-ai-faq-question {
          width: 100%;
          padding: 0.875rem 1rem;
          background: transparent;
          border: none;
          text-align: left;
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 0.75rem;
          transition: background 0.2s;
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .hachiwa-ai-faq-question:hover {
          background: var(--bg-surface-secondary, #f1f1f1);
        }

        .hachiwa-ai-faq-question svg {
          flex-shrink: 0;
          color: var(--primary-500, #0066cc);
        }

        .hachiwa-ai-faq-answer {
          padding: 0.875rem 1rem;
          border-top: 1px solid var(--border-subtle, #e5e5e5);
          background: var(--bg-body);
          font-size: 0.8125rem;
          line-height: 1.6;
          color: var(--text-secondary, #666);
          white-space: pre-wrap;
          animation: fadeIn 0.2s ease-out;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .hachiwa-ai-footer {
          padding: 0.75rem 1rem;
          border-top: 1px solid var(--border-subtle, #e5e5e5);
          background: var(--bg-surface-secondary, #f1f1f1);
          text-align: center;
          flex-shrink: 0;
        }

        .hachiwa-ai-footer p {
          font-size: 0.75rem;
          color: var(--text-tertiary, #999);
          margin: 0;
        }

        .hachiwa-ai-footer a {
          color: var(--primary-500, #0066cc);
          text-decoration: none;
          font-weight: 600;
        }

        .hachiwa-ai-btn {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--primary-500, #0066cc) 0%, var(--accent-500, #00cc99) 100%);
          border: none;
          color: white;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 20px rgba(0, 102, 204, 0.4);
          transition: all 0.3s;
          position: relative;
        }

        .hachiwa-ai-btn:hover {
          transform: scale(1.05);
          box-shadow: 0 6px 30px rgba(0, 102, 204, 0.5);
        }

        .hachiwa-ai-pulse {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          borderRadius: 50%;
          border: 2px solid var(--primary-500, #0066cc);
          animation: pulse 2s infinite;
        }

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

        /* Mobile Responsive */
        @media (max-width: 640px) {
          .hachiwa-ai-container {
            bottom: 1rem;
            right: 1rem;
            left: 1rem;
          }

          .hachiwa-ai-window {
            width: 100%;
            max-width: none;
            height: calc(100vh - 8rem);
            max-height: none;
            left: 0;
            right: 0;
          }

          .hachiwa-ai-btn {
            width: 52px;
            height: 52px;
            margin-left: auto;
          }

          .hachiwa-ai-header {
            padding: 1rem;
          }

          .hachiwa-ai-title {
            font-size: 1rem;
          }

          .hachiwa-ai-subtitle {
            font-size: 0.6875rem;
          }

          .hachiwa-ai-search {
            padding: 0.875rem;
          }

          .hachiwa-ai-categories {
            padding: 0.625rem 0.875rem;
          }

          .hachiwa-ai-content {
            padding: 0.875rem;
          }

          .hachiwa-ai-faq-question {
            padding: 0.75rem 0.875rem;
            font-size: 0.8125rem;
          }

          .hachiwa-ai-faq-answer {
            padding: 0.75rem 0.875rem;
            font-size: 0.75rem;
          }
        }

        @media (max-width: 480px) {
          .hachiwa-ai-window {
            height: calc(100vh - 6rem);
          }
        }
      `}</style>
    </div>
  );
}

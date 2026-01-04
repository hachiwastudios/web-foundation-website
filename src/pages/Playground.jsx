import { Helmet } from 'react-helmet-async';
import { useState, useRef, useEffect } from 'react';
import { Play, RotateCcw, Copy, Download, Code2, Eye, Maximize2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Playground() {
  const iframeRef = useRef(null);
  const { theme } = useTheme();
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState('');
  const [activeTab, setActiveTab] = useState('code'); // 'code' or 'preview'

  const defaultCode = `<!-- Try editing this HTML! -->
<!DOCTYPE html>
<html lang="en" data-theme="${theme}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Web Foundation Playground</title>
  <link rel="stylesheet" href="https://unpkg.com/@hachiwastudios/web-foundation@1.0.0/template/assets/css/utility.css">
  <script src="https://unpkg.com/@hachiwastudios/web-foundation@1.0.0/template/assets/js/hachiwa.js" defer></script>
</head>
<body class="bg-body text-primary p-6">

  <!-- Hero Section -->
  <div class="text-center mb-8">
    <h1 class="text-[48px] font-bold mb-4">
      Welcome to Web Foundation
    </h1>
    <p class="text-secondary text-lg mb-6">
      Edit the code on the left to see live updates!
    </p>
    <button class="btn btn-primary btn-lg">
      Get Started
    </button>
  </div>

  <!-- Feature Cards -->
  <div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-8">
    <div class="card p-6 text-center">
      <div class="text-[40px] mb-3">🎨</div>
      <h3 class="text-xl font-semibold mb-2">15 Themes</h3>
      <p class="text-secondary text-sm">
        Beautiful color palettes for any project
      </p>
    </div>

    <div class="card p-6 text-center">
      <div class="text-[40px] mb-3">⚡</div>
      <h3 class="text-xl font-semibold mb-2">800+ Utilities</h3>
      <p class="text-secondary text-sm">
        Build without writing custom CSS
      </p>
    </div>

    <div class="card p-6 text-center">
      <div class="text-[40px] mb-3">🚀</div>
      <h3 class="text-xl font-semibold mb-2">Zero Config</h3>
      <p class="text-secondary text-sm">
        Works immediately, no build tools needed
      </p>
    </div>
  </div>

  <!-- Example Components -->
  <div class="max-w-2xl mx-auto">
    <div class="bg-surface p-6 rounded-lg border border-subtle mb-4">
      <h2 class="text-2xl font-bold mb-4">Try Utility Classes</h2>
      <p class="text-secondary mb-4">
        Web Foundation includes utilities for spacing, typography, colors, flexbox, grid, and more!
      </p>
      <div class="flex gap-3 flex-wrap">
        <span class="badge badge-primary">Primary</span>
        <span class="badge badge-success">Success</span>
        <span class="badge badge-warning">Warning</span>
        <span class="badge badge-danger">Danger</span>
      </div>
    </div>

    <div class="alert alert-info">
      <strong>💡 Pro Tip:</strong> Use bracket syntax for custom values like
      <code class="bg-surface-secondary px-2 py-1 rounded">text-[24px]</code>
    </div>
  </div>

</body>
</html>`;

  const [code, setCode] = useState(() => {
    return localStorage.getItem('playground-code') || defaultCode;
  });

  const updatePreview = () => {
    if (iframeRef.current) {
      const iframe = iframeRef.current;
      const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;

      // Clear previous content
      iframeDoc.open();
      iframeDoc.write(code);
      iframeDoc.close();

      // Ensure all external resources are loaded
      if (iframeDoc.head) {
        // Force reload of stylesheets if needed
        const links = iframeDoc.head.querySelectorAll('link[rel="stylesheet"]');
        links.forEach(link => {
          const href = link.getAttribute('href');
          if (href) {
            link.setAttribute('href', href);
          }
        });
      }
    }
  };

  useEffect(() => {
    // Initial load with a small delay to ensure iframe is ready
    const timer = setTimeout(() => {
      updatePreview();
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      localStorage.setItem('playground-code', code);
    }, 1000);
    return () => clearTimeout(timer);
  }, [code]);

  const handleRun = () => {
    updatePreview();
  };

  const handleReset = () => {
    setCode(defaultCode);
    setTimeout(updatePreview, 100);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopiedMessage('Code copied to clipboard!');
    setTimeout(() => setCopiedMessage(''), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([code], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'playground-export.html';
    a.click();
    URL.revokeObjectURL(url);
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  return (
    <>
      <Helmet>
        <title>Playground - Web Foundation</title>
        <meta name="description" content="Try Web Foundation live in your browser" />
      </Helmet>

      {/* Info Bar */}
      <div style={{
        background: 'var(--bg-surface-secondary, #f1f1f1)',
        borderBottom: '1px solid var(--border-subtle, #e5e5e5)',
        padding: '1rem 2rem'
      }}>
        <div style={{
          maxWidth: '100%',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div>
            <h1 style={{
              fontSize: '1.5rem',
              fontWeight: 700,
              marginBottom: '0.25rem',
              color: 'var(--text-primary)'
            }}>
              Live Playground
            </h1>
            <p style={{
              fontSize: '0.875rem',
              color: 'var(--text-secondary, #666)'
            }}>
              Edit HTML code and see real-time results with Web Foundation
            </p>
          </div>

          {/* Toolbar */}
          <div style={{
            display: 'flex',
            gap: '0.5rem',
            flexWrap: 'wrap'
          }}>
            <button
              onClick={handleRun}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.625rem 1.25rem',
                background: 'var(--primary-500, #0066cc)',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                fontSize: '0.875rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = '0.9';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = '1';
              }}
            >
              <Play size={16} />
              Run Code
            </button>

            <button
              onClick={handleReset}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.625rem 1.25rem',
                background: 'var(--bg-surface, #fff)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-subtle, #e5e5e5)',
                borderRadius: '6px',
                fontSize: '0.875rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              <RotateCcw size={16} />
              Reset
            </button>

            <button
              onClick={handleCopy}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.625rem 1.25rem',
                background: 'var(--bg-surface, #fff)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-subtle, #e5e5e5)',
                borderRadius: '6px',
                fontSize: '0.875rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              <Copy size={16} />
              Copy
            </button>

            <button
              onClick={handleDownload}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.625rem 1.25rem',
                background: 'var(--bg-surface, #fff)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-subtle, #e5e5e5)',
                borderRadius: '6px',
                fontSize: '0.875rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              <Download size={16} />
              Download
            </button>

            <button
              onClick={toggleFullscreen}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.625rem 1.25rem',
                background: 'var(--bg-surface, #fff)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-subtle, #e5e5e5)',
                borderRadius: '6px',
                fontSize: '0.875rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              <Maximize2 size={16} />
              {isFullscreen ? 'Exit' : 'Fullscreen'}
            </button>
          </div>
        </div>

        {copiedMessage && (
          <div style={{
            marginTop: '1rem',
            padding: '0.75rem 1rem',
            background: 'var(--primary-500, #0066cc)',
            color: 'white',
            borderRadius: '6px',
            fontSize: '0.875rem',
            fontWeight: 600,
            textAlign: 'center'
          }}>
            {copiedMessage}
          </div>
        )}
      </div>

      {/* Mobile Tabs */}
      <div className="mobile-tabs" style={{
        display: 'none',
        borderBottom: '1px solid var(--border-subtle, #e5e5e5)',
        background: 'var(--bg-surface, #fff)'
      }}>
        <div style={{ display: 'flex' }}>
          <button
            onClick={() => setActiveTab('code')}
            style={{
              flex: 1,
              padding: '0.75rem',
              background: activeTab === 'code' ? 'var(--primary-500, #0066cc)' : 'transparent',
              color: activeTab === 'code' ? 'white' : 'var(--text-secondary, #666)',
              border: 'none',
              borderBottom: activeTab === 'code' ? '3px solid var(--primary-500, #0066cc)' : 'none',
              fontWeight: 600,
              fontSize: '0.875rem',
              cursor: 'pointer',
              transition: 'all 0.2s',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem'
            }}
          >
            <Code2 size={16} />
            Code
          </button>
          <button
            onClick={() => setActiveTab('preview')}
            style={{
              flex: 1,
              padding: '0.75rem',
              background: activeTab === 'preview' ? 'var(--primary-500, #0066cc)' : 'transparent',
              color: activeTab === 'preview' ? 'white' : 'var(--text-secondary, #666)',
              border: 'none',
              borderBottom: activeTab === 'preview' ? '3px solid var(--primary-500, #0066cc)' : 'none',
              fontWeight: 600,
              fontSize: '0.875rem',
              cursor: 'pointer',
              transition: 'all 0.2s',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem'
            }}
          >
            <Eye size={16} />
            Preview
          </button>
        </div>
      </div>

      {/* Editor and Preview */}
      <div style={{
        display: 'flex',
        flexDirection: isFullscreen ? 'column' : 'row',
        height: isFullscreen ? '100vh' : 'calc(100vh - 180px)',
        overflow: 'hidden'
      }}>
        {/* Code Editor */}
        {!isFullscreen && (
          <div
            className="code-editor-panel"
            style={{
              width: '50%',
              display: activeTab === 'code' ? 'flex' : 'none',
              flexDirection: 'column',
              borderRight: '1px solid var(--border-subtle, #e5e5e5)',
              background: '#1e1e1e'
            }}
          >
            <div style={{
              padding: '0.75rem 1rem',
              background: '#2d2d2d',
              borderBottom: '1px solid #1e1e1e',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: '#d4d4d4',
              fontSize: '0.875rem',
              fontWeight: 600
            }}>
              <Code2 size={16} />
              HTML Editor
            </div>

            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              style={{
                flex: 1,
                width: '100%',
                padding: '1.5rem',
                background: '#1e1e1e',
                color: '#d4d4d4',
                border: 'none',
                fontFamily: '"Fira Code", "Consolas", "Monaco", monospace',
                fontSize: '14px',
                lineHeight: '1.6',
                resize: 'none',
                outline: 'none'
              }}
              spellCheck="false"
            />
          </div>
        )}

        {/* Live Preview */}
        <div
          className="preview-panel"
          style={{
            width: isFullscreen ? '100%' : '50%',
            display: activeTab === 'preview' ? 'flex' : isFullscreen ? 'flex' : 'flex',
            flexDirection: 'column',
            background: 'var(--bg-body)'
          }}
        >
          <div style={{
            padding: '0.75rem 1rem',
            background: 'var(--bg-surface, #fff)',
            borderBottom: '1px solid var(--border-subtle, #e5e5e5)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: 'var(--text-primary)',
            fontSize: '0.875rem',
            fontWeight: 600
          }}>
            <Eye size={16} />
            Live Preview
          </div>

          <iframe
            ref={iframeRef}
            title="preview"
            sandbox="allow-scripts allow-same-origin allow-forms"
            style={{
              flex: 1,
              width: '100%',
              border: 'none',
              background: 'white'
            }}
          />
        </div>
      </div>

      <style>{`
        @media (min-width: 769px) {
          .code-editor-panel,
          .preview-panel {
            display: flex !important;
          }
        }

        @media (max-width: 768px) {
          .mobile-tabs {
            display: block !important;
          }

          .code-editor-panel,
          .preview-panel {
            width: 100% !important;
          }

          .code-editor-panel {
            display: ${activeTab === 'code' ? 'flex' : 'none'} !important;
          }

          .preview-panel {
            display: ${activeTab === 'preview' ? 'flex' : 'none'} !important;
          }

          ${isFullscreen ? `
            .mobile-tabs {
              display: none !important;
            }
            .preview-panel {
              display: flex !important;
            }
          ` : ''}
        }
      `}</style>
    </>
  );
}

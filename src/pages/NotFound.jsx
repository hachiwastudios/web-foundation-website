import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>404 - Page Not Found</title>
      </Helmet>

      <div className="min-h-screen flex items-center justify-center py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-9xl font-bold mb-4 text-primary-500">404</h1>
          <h2 className="text-4xl font-bold mb-4">Page Not Found</h2>
          <p className="text-xl text-secondary mb-8 max-w-md mx-auto">
            Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
          </p>
          <div className="flex gap-4 justify-center flex-col sm:flex-row">
            <Link to="/" className="btn btn-lg btn-primary">
              Go Home
            </Link>
            <Link to="/docs" className="btn btn-lg btn-outline">
              Browse Docs
            </Link>
          </div>

          {/* Helpful Links */}
          <div className="mt-16">
            <p className="text-secondary mb-6">Here are some helpful links instead:</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/playground" className="text-primary-500" style={{ textDecoration: 'none', fontWeight: 500 }}>
                Playground
              </Link>
              <Link to="/learn" className="text-primary-500" style={{ textDecoration: 'none', fontWeight: 500 }}>
                Learn
              </Link>
              <Link to="/changelog" className="text-primary-500" style={{ textDecoration: 'none', fontWeight: 500 }}>
                Changelog
              </Link>
              <Link to="/contributions" className="text-primary-500" style={{ textDecoration: 'none', fontWeight: 500 }}>
                Showcase
              </Link>
              <Link to="/contact" className="text-primary-500" style={{ textDecoration: 'none', fontWeight: 500 }}>
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

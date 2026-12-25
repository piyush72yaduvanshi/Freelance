import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import { Button } from '../components/common/Button';

export const NotFoundPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "404 - Page Not Found | NOIRÉ STUDIO";
  }, []);

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-noir-950 px-4 py-20">
      <div className="max-w-md w-full text-center space-y-6 bg-noir-900 border border-gold-500/30 p-8 sm:p-10 rounded-2xl shadow-2xl">
        <span className="text-gold-400 text-3xl">✦</span>
        <h1 className="font-serif text-6xl sm:text-7xl font-bold text-gold-gradient">
          404
        </h1>
        <h2 className="font-serif text-2xl text-ivory-50">
          Page In The Atelier Vault
        </h2>
        <p className="text-sm text-ivory-300 font-light leading-relaxed">
          The styling ritual or page you are looking for has been relocated or is under bespoke curation.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/">
            <Button variant="gold" size="md" icon={<Home className="w-4 h-4" />}>
              Return Home
            </Button>
          </Link>
          <Link to="/services">
            <Button variant="secondary" size="md" icon={<ArrowLeft className="w-4 h-4" />}>
              View Services
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

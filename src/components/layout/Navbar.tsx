import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_ITEMS } from '../../data';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const contactButtonClasses = 'inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium text-body-sm transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-steel-blue text-white hover:bg-steel-blue/90 focus-visible:ring-steel-blue shadow-sm hover:shadow-md';

  const contactButtonGhostClasses = 'inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium text-body-sm transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 text-slate-medium hover:text-slate-deep hover:bg-slate-100 focus-visible:ring-slate-400';

  const mobileContactButtonClasses = 'inline-flex items-center justify-center gap-2 w-full px-6 py-3 rounded-lg font-medium text-body transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-steel-blue text-white hover:bg-steel-blue/90 focus-visible:ring-steel-blue shadow-sm hover:shadow-md';

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm border-b border-slate-200' : 'bg-transparent'
    }`}>
      <nav className="container-custom" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link to="/" className="flex items-center gap-2 font-semibold text-h3 text-slate-deep" aria-label="Imran Khan - Home">
            <span className="text-steel-blue font-mono text-lg">IK</span>
            <span className="hidden sm:block">IMRAN KHAN</span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`relative font-medium text-body-sm transition-colors duration-200 ${
                  location.pathname === item.href
                    ? 'text-steel-blue'
                    : 'text-slate-medium hover:text-slate-deep'
                }`}
              >
                {item.label}
                {location.pathname === item.href && (
                  <span className="absolute bottom-[-6px] left-0 right-0 h-0.5 bg-steel-blue rounded-full" />
                )}
              </Link>
            ))}
            <Link to="/contact" className={contactButtonClasses}>
              Contact
            </Link>
          </div>

          <div className="lg:hidden flex items-center gap-4">
            <Link to="/contact" className={contactButtonGhostClasses}>
              Contact
            </Link>
            <button
              className="p-2 rounded-lg text-slate-medium hover:text-slate-deep hover:bg-slate-100 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
          role="navigation"
          aria-label="Mobile navigation"
        >
          <div className="py-4 space-y-2 border-t border-slate-100">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`block px-2 py-3 rounded-lg font-medium text-body transition-colors duration-200 ${
                  location.pathname === item.href
                    ? 'bg-steel-blue/10 text-steel-blue'
                    : 'text-slate-medium hover:bg-slate-50 hover:text-slate-deep'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2">
              <Link to="/contact" className={mobileContactButtonClasses}>
                Contact Imran
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
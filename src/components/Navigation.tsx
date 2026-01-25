import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Button from './Button';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const navItems = [
    { label: 'Home', id: 'hero' },
    { label: 'Features', id: 'features' },
    { label: 'Community', id: 'global-community' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-black/90 backdrop-blur-xl shadow-2xl border-b border-white/10'
          : 'bg-transparent'
      }`}
      style={{
        backdropFilter: isScrolled ? 'blur(20px) saturate(180%)' : 'none',
        background: isScrolled 
          ? 'linear-gradient(135deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.95) 50%, rgba(0,0,0,0.85) 100%)'
          : 'transparent'
      }}
    >
      <div className="container-responsive">
        {/* Glass effect overlay when scrolled */}
        {isScrolled && (
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
        )}
        
        <div className={`flex items-center justify-between relative z-10 transition-all duration-500 ${
          isScrolled ? 'h-16' : 'h-20'
        }`}>
          {/* Logo - Standard Size Reduction */}
          <div 
            className="flex items-center gap-3 cursor-pointer touch-target"
            onClick={() => scrollToSection('hero')}
          >
            <img 
              src="/images/Frame 1597886312.png" 
              alt="Eccentro Logo" 
              className={`object-contain transition-all duration-500 ${
                isScrolled 
                  ? 'w-8 h-8' 
                  : 'w-10 h-10'
              }`}
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                const parent = target.parentElement;
                if (parent) {
                  const sizeClass = isScrolled ? 'w-8 h-8' : 'w-10 h-10';
                  parent.innerHTML = `<div class="${sizeClass} bg-gradient-to-br from-blue-400 to-cyan-400 rounded-lg flex items-center justify-center text-white font-bold text-sm">E</div>`;
                }
              }}
            />
            <span className={`font-bold transition-all duration-500 bg-gradient-to-r from-white to-gray-100 bg-clip-text text-transparent ${
              isScrolled ? 'text-xl' : 'text-2xl'
            }`}>Eccentro</span>
          </div>

          {/* Desktop Navigation - Standard Sizing */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="font-medium text-base transition-all duration-300 relative group touch-target text-white/90 hover:text-white"
              >
                {item.label}
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-200 group-hover:w-full ${
                  isScrolled ? 'bg-blue-400' : 'bg-white'
                }`}></span>
              </button>
            ))}
          </div>

          {/* Desktop CTA - Standard Button Size */}
          <div className="hidden md:block">
            <Button 
              variant="primary" 
              className={`transition-all duration-500 px-6 py-3 text-base min-h-[48px] ${
                isScrolled 
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:from-blue-700 hover:to-cyan-700 shadow-lg' 
                  : 'bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20'
              }`}
              onClick={() => scrollToSection('download')}
            >
              Download App
            </Button>
          </div>

          {/* Mobile Menu Button - Standard Touch Target */}
          <button
            className={`md:hidden touch-target transition-all duration-500 rounded-lg p-2 ${
              isScrolled 
                ? 'text-white/90 hover:text-blue-400 hover:bg-white/10' 
                : 'text-white/90 hover:text-white hover:bg-white/10'
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu - Improved Color Gradient */}
        {isMobileMenuOpen && (
          <div 
            className="md:hidden border-t border-white/10 py-3 xs:py-4 sm:py-6 animate-fade-in-up"
            style={{
              background: 'linear-gradient(135deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.95) 50%, rgba(0,0,0,0.9) 100%)',
              backdropFilter: 'blur(20px) saturate(180%)'
            }}
          >
            <div className="flex flex-col gap-1 xs:gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-left px-4 xs:px-6 py-3 xs:py-4 text-white/90 hover:text-blue-400 hover:bg-white/10 rounded-lg transition-colors duration-200 text-sm xs:text-base touch-target"
                >
                  {item.label}
                </button>
              ))}
              <div className="px-4 xs:px-6 pt-2 xs:pt-3">
                <Button 
                  variant="primary" 
                  className="w-full px-4 xs:px-6 py-3 xs:py-4 text-sm xs:text-base bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:from-blue-700 hover:to-cyan-700 min-h-[44px] shadow-lg"
                  onClick={() => scrollToSection('download')}
                >
                  Download App
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
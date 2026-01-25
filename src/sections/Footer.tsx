import { Facebook, Twitter, Instagram, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleSocialClick = (platform: string) => {
    const urls = {
      facebook: 'https://facebook.com/eccentro',
      twitter: 'https://twitter.com/eccentro',
      instagram: 'https://www.instagram.com/eccentro.app?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==',
      linkedin: 'https://linkedin.com/company/eccentro',
      email: 'mailto:eccentro.app@gmail.com'
    };
    
    if (platform === 'email') {
      window.location.href = urls[platform as keyof typeof urls];
    } else {
      window.open(urls[platform as keyof typeof urls], '_blank');
    }
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-black section-padding text-white">
      <div className="container-responsive">
        {/* Main Footer Content - Improved Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12 mb-12">
          {/* Brand Section - Better Alignment */}
          <div className="sm:col-span-2 lg:col-span-1 space-y-4">
            <div className="flex items-center gap-3">
              <img 
                src="/images/Frame 1597886312.png" 
                alt="Eccentro Logo" 
                className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    parent.innerHTML = '<div class="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-lg flex items-center justify-center text-white font-bold text-sm">E</div>';
                  }
                }}
              />
              <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-white via-gray-100 to-white bg-clip-text text-transparent">Eccentro</span>
            </div>
            <p className="text-gray-400 leading-relaxed text-sm sm:text-base max-w-xs">
              Connecting Indians across the world through community, services, and shared experiences.
            </p>
            
            {/* Social Icons - Moved to brand section for better mobile layout */}
            <div className="flex items-center gap-3 pt-2">
              {[
                { platform: 'facebook', icon: Facebook, label: 'Facebook' },
                { platform: 'twitter', icon: Twitter, label: 'Twitter' },
                { platform: 'instagram', icon: Instagram, label: 'Instagram' },
                { platform: 'linkedin', icon: Linkedin, label: 'LinkedIn' },
                { platform: 'email', icon: Mail, label: 'Email' }
              ].map(({ platform, icon: Icon, label }) => (
                <button 
                  key={platform}
                  onClick={() => handleSocialClick(platform)}
                  className="w-10 h-10 bg-white/5 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-blue-600/20 transition-all duration-300 hover:scale-110 border border-white/10 touch-target group"
                  aria-label={`Follow us on ${label}`}
                >
                  <Icon className="w-4 h-4 text-gray-400 group-hover:text-blue-400 transition-colors" />
                </button>
              ))}
            </div>
          </div>

          {/* Features - Proper Alignment */}
          <div className="text-left">
            <h3 className="text-base font-semibold text-white mb-4">Features</h3>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => scrollToSection('features')} 
                  className="text-gray-400 hover:text-blue-400 transition-colors text-sm text-left block w-full"
                >
                  Community Groups
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('features')} 
                  className="text-gray-400 hover:text-blue-400 transition-colors text-sm text-left block w-full"
                >
                  Cloud Kitchen
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('features')} 
                  className="text-gray-400 hover:text-blue-400 transition-colors text-sm text-left block w-full"
                >
                  Local Services
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('features')} 
                  className="text-gray-400 hover:text-blue-400 transition-colors text-sm text-left block w-full"
                >
                  Business Platform
                </button>
              </li>
            </ul>
          </div>

          {/* Company - Proper Alignment */}
          <div className="text-left">
            <h3 className="text-base font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => scrollToSection('hero')} 
                  className="text-gray-400 hover:text-blue-400 transition-colors text-sm text-left block w-full"
                >
                  About Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('global-community')} 
                  className="text-gray-400 hover:text-blue-400 transition-colors text-sm text-left block w-full"
                >
                  Community
                </button>
              </li>
              <li>
                <a 
                  href="/careers" 
                  className="text-gray-400 hover:text-blue-400 transition-colors text-sm text-left block"
                >
                  Careers
                </a>
              </li>
              <li>
                <a 
                  href="/contact" 
                  className="text-gray-400 hover:text-blue-400 transition-colors text-sm text-left block"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Legal - Proper Alignment */}
          <div className="text-left">
            <h3 className="text-base font-semibold text-white mb-4">Legal</h3>
            <ul className="space-y-3">
              <li>
                <a 
                  href="/privacy" 
                  className="text-gray-400 hover:text-blue-400 transition-colors text-sm text-left block"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a 
                  href="/terms" 
                  className="text-gray-400 hover:text-blue-400 transition-colors text-sm text-left block"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a 
                  href="/cookies" 
                  className="text-gray-400 hover:text-blue-400 transition-colors text-sm text-left block"
                >
                  Cookie Policy
                </a>
              </li>
              <li>
                <a 
                  href="/support" 
                  className="text-gray-400 hover:text-blue-400 transition-colors text-sm text-left block"
                >
                  Support
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section - Simplified and Better Aligned */}
        <div className="border-t border-gray-800 pt-8">
          <div className="text-center">
            <p className="text-gray-400 text-sm">
              © {currentYear} Eccentro. All rights reserved. Made with ❤️ for Indians worldwide.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

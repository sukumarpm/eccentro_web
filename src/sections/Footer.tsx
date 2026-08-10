import { Facebook, Instagram, Linkedin, Mail, Twitter } from 'lucide-react';

const logo = '/logo.png';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleSocialClick = (platform: string) => {
    const urls = {
      facebook: 'https://facebook.com/eccentro',
      twitter: 'https://twitter.com/eccentro',
      instagram: 'https://www.instagram.com/eccentro.app',
      linkedin: 'https://linkedin.com/company/eccentro',
      email: 'mailto:eccentro.app@gmail.com',
    };

    const url = urls[platform as keyof typeof urls];

    if (platform === 'email') {
      window.location.href = url;
    } else {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-10">
          {/* Brand Section */}
          <div className="text-left">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 flex items-center justify-center">
                <img
                  src={logo}
                  alt="eccentro Logo"
                  className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const parent = target.parentElement;
                    if (parent) {
                      parent.innerHTML = 'E';
                    }
                  }}
                />
              </div>
              <span className="text-xl font-semibold">eccentro</span>
            </div>

            <p className="text-gray-400 text-sm leading-6 max-w-sm">
              Connecting Indians across the world through community, services, and shared experiences.
            </p>

            <div className="flex items-center gap-3 pt-5">
              {[
                { platform: 'facebook', icon: Facebook, label: 'Facebook' },
                { platform: 'twitter', icon: Twitter, label: 'Twitter' },
                { platform: 'instagram', icon: Instagram, label: 'Instagram' },
                { platform: 'linkedin', icon: Linkedin, label: 'LinkedIn' },
                { platform: 'email', icon: Mail, label: 'Email' },
              ].map(({ platform, icon: Icon, label }) => (
                <button
                  key={platform}
                  type="button"
                  onClick={() => handleSocialClick(platform)}
                  className="w-10 h-10 bg-white/5 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-blue-600/20 transition-all duration-300 hover:scale-110 border border-white/10 touch-target group"
                  aria-label={platform === 'email' ? 'Email eccentro' : `Follow eccentro on ${label}`}
                >
                  <Icon className="w-4 h-4 text-gray-400 group-hover:text-blue-400 transition-colors" />
                </button>
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="text-left">
            <h3 className="text-base font-semibold text-white mb-4">Features</h3>
            <ul className="space-y-3">
              {['Community Groups', 'Cloud Kitchen', 'Local Services', 'Business Platform'].map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => scrollToSection('features')}
                    className="text-gray-400 hover:text-blue-400 transition-colors text-sm text-left block w-full"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="text-left">
            <h3 className="text-base font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-3">
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('hero')}
                  className="text-gray-400 hover:text-blue-400 transition-colors text-sm text-left block w-full"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('global-community')}
                  className="text-gray-400 hover:text-blue-400 transition-colors text-sm text-left block w-full"
                >
                  Community
                </button>
              </li>
              <li>
                <a href="/careers" className="text-gray-400 hover:text-blue-400 transition-colors text-sm text-left block">
                  Careers
                </a>
              </li>
              <li>
                <a href="/contact" className="text-gray-400 hover:text-blue-400 transition-colors text-sm text-left block">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="text-left">
            <h3 className="text-base font-semibold text-white mb-4">Legal</h3>
            <ul className="space-y-3">
              <li>
                <a href="/privacy.html" className="text-gray-400 hover:text-blue-400 transition-colors text-sm text-left block">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms.html" className="text-gray-400 hover:text-blue-400 transition-colors text-sm text-left block">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="/cookies.html" className="text-gray-400 hover:text-blue-400 transition-colors text-sm text-left block">
                  Cookie Policy
                </a>
              </li>
              <li>
                <a href="/support.html" className="text-gray-400 hover:text-blue-400 transition-colors text-sm text-left block">
                  Support
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-8">
          <div className="text-center">
            <p className="text-gray-400 text-sm">
              © {currentYear} eccentro. All rights reserved. Made with ❤️ for Indians worldwide.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
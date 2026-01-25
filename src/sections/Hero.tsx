import Button from '../components/Button';
import { useState, useEffect } from 'react';

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const scrollToDownload = () => {
    const element = document.getElementById('download');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen bg-black flex items-center justify-center overflow-hidden">
      {/* Original Complex Background Gradient - Same as before */}
      <div className="absolute inset-0 bg-black">
        {/* Complex multi-layered glow effect */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-full">
          {/* Outer cyan/turquoise glow - widest layer */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-4/5 bg-gradient-radial from-cyan-400/25 via-cyan-500/15 via-transparent to-transparent rounded-full blur-3xl"></div>
          
          {/* Middle blue glow layer */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4/5 h-3/5 bg-gradient-radial from-blue-400/35 via-blue-500/20 via-transparent to-transparent rounded-full blur-2xl"></div>
          
          {/* Inner bright blue/cyan core */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/5 h-2/5 bg-gradient-radial from-cyan-300/40 via-blue-400/25 via-transparent to-transparent rounded-full blur-xl"></div>
          
          {/* Brightest center core */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2/5 h-1/4 bg-gradient-radial from-cyan-200/30 via-cyan-300/20 to-transparent rounded-full blur-lg"></div>
          
          {/* Additional side glows for width */}
          <div className="absolute bottom-10 left-1/4 w-1/3 h-1/3 bg-gradient-radial from-blue-400/20 via-cyan-400/10 to-transparent rounded-full blur-2xl"></div>
          <div className="absolute bottom-10 right-1/4 w-1/3 h-1/3 bg-gradient-radial from-cyan-400/20 via-blue-400/10 to-transparent rounded-full blur-2xl"></div>
        </div>
        
        {/* Very subtle top ambient */}
        <div className="absolute top-0 left-0 right-0 h-1/4 bg-gradient-to-b from-gray-900/20 via-transparent to-transparent"></div>
      </div>

      {/* Main Content - Centered like AgencyBirth */}
      <div className="relative z-10 container-responsive text-center">
        <div className="max-w-4xl mx-auto">
          {/* Profile Avatars Badge - Similar to AgencyBirth */}
          <div className={`inline-flex items-center gap-3 mb-8 transition-all duration-1000 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>
            {/* Profile avatars */}
            <div className="flex -space-x-2">
              {[
                'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop&crop=face',
                'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&fit=crop&crop=face',
                'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=80&h=80&fit=crop&crop=face',
                'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=80&h=80&fit=crop&crop=face'
              ].map((imageUrl, i) => (
                <div
                  key={i}
                  className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white/20 overflow-hidden"
                >
                  <img
                    src={imageUrl}
                    alt={`Community member ${i + 1}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      // Replace with a different backup image URL
                      const backupImages = [
                        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face',
                        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face',
                        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face',
                        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=face'
                      ];
                      
                      if (!target.dataset.retried) {
                        target.dataset.retried = 'true';
                        target.src = backupImages[i];
                      } else {
                        // If backup also fails, create a colorful avatar
                        target.style.display = 'none';
                        const parent = target.parentElement;
                        if (parent) {
                          const colors = [
                            'from-blue-400 to-blue-600',
                            'from-green-400 to-green-600', 
                            'from-purple-400 to-purple-600',
                            'from-pink-400 to-pink-600'
                          ];
                          parent.innerHTML = `<div class="w-full h-full bg-gradient-to-br ${colors[i]} flex items-center justify-center text-white text-xs font-semibold">${String.fromCharCode(65 + i)}</div>`;
                        }
                      }
                    }}
                  />
                </div>
              ))}
            </div>
            <span className="text-sm text-white/80 font-medium">150,000+ currently connected</span>
          </div>

          {/* Main Headline - AgencyBirth Style */}
          <div className="mb-8">
            <h1 className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight transition-all duration-1000 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`} style={{ transitionDelay: '0.2s' }}>
              <span className="block text-white mb-2">Connecting Indians</span>
              <span className="block text-white italic font-light">
                Living Abroad, Everywhere
              </span>
            </h1>
          </div>

          {/* Subtext */}
          <div className={`mb-12 transition-all duration-1000 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`} style={{ transitionDelay: '0.4s' }}>
            <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
              Build your community and achieve true connection with the right network & support.
            </p>
          </div>

          {/* Modern Download Button - Enhanced Design */}
          <div className={`transition-all duration-1000 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`} style={{ transitionDelay: '0.6s' }}>
            <Button 
              variant="primary" 
              onClick={scrollToDownload} 
              className="group relative inline-flex items-center gap-3 px-8 py-4 text-lg font-semibold rounded-2xl bg-gradient-to-r from-white via-gray-50 to-white text-black hover:from-gray-50 hover:via-white hover:to-gray-50 transition-all duration-300 hover:scale-105 hover:shadow-2xl shadow-xl border border-white/20 backdrop-blur-sm overflow-hidden"
            >
              {/* Background shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              
              {/* Download icon */}
              <svg className="w-5 h-5 transition-transform group-hover:translate-y-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
              
              <span className="relative z-10">Download App Now</span>
              
              {/* Subtle glow effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-400/10 via-cyan-400/10 to-blue-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
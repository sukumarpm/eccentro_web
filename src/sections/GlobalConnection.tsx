import { Heart, Globe } from 'lucide-react';
import { useScrollAnimation, useStaggeredAnimation } from '../hooks/useScrollAnimation';

export default function GlobalConnection() {
  const { elementRef: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { containerRef: statsRef, visibleItems: statsVisible } = useStaggeredAnimation(4, 150);
  const { elementRef: communityRef, isVisible: communityVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section id="global-community" className="section-padding bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden">
      {/* Background Elements - Clean Design */}
      <div className="absolute inset-0">
        {/* Animated Connection Dots */}
        <div className="absolute inset-0 opacity-20">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 xs:w-2 xs:h-2 bg-white rounded-full animate-pulse"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
      </div>

      <div className="relative container-responsive text-center">
        <div className="space-y-8 xs:space-y-12">
          {/* Header - Clean Design with Animation */}
          <div 
            ref={headerRef}
            className={`space-y-6 transition-all duration-1000 ${
              headerVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
              <Globe className="w-4 h-4 text-white" />
              <span className="text-sm font-semibold text-white">Global Community</span>
            </div>

            <h2 className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              No matter where you live,
              <span className="block mt-2 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                you're never alone.
              </span>
            </h2>

            <p className="text-base xs:text-lg sm:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
              From Dubai to Toronto, Indians everywhere are building connections and supporting each other through Eccentro.
            </p>
          </div>

          {/* Global Stats - Simple Clean Cards with Animation */}
          <div 
            ref={statsRef}
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 xs:gap-4 sm:gap-6 max-w-5xl mx-auto"
          >
            {[
              { country: 'UAE', users: '50K+' },
              { country: 'Saudi Arabia', users: '35K+' },
              { country: 'Canada', users: '25K+' },
              { country: 'USA', users: '40K+' }
            ].map((stat, i) => (
              <div
                key={i}
                className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl xs:rounded-2xl p-4 xs:p-5 sm:p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300 group ${
                  statsVisible[i] ? 'animate-scale-in' : 'opacity-0 scale-90'
                }`}
                style={{ 
                  transitionDelay: statsVisible[i] ? `${i * 150}ms` : '0ms' 
                }}
              >
                <div className="text-center space-y-1 xs:space-y-2">
                  <div className="text-lg xs:text-xl sm:text-2xl font-bold text-white">{stat.users}</div>
                  <div className="text-white/70 text-xs xs:text-sm font-medium">{stat.country}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Community Avatars - Clean Design with Animation */}
          <div 
            ref={communityRef}
            className={`flex flex-col sm:flex-row justify-center items-center gap-6 xs:gap-8 transition-all duration-1000 ${
              communityVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="flex -space-x-2 xs:-space-x-3">
              {[
                'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
                'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
                'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
                'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
                'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
                'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face'
              ].slice(0, 6).map((imageUrl, i) => (
                <div
                  key={i}
                  className="relative w-12 h-12 xs:w-16 xs:h-16 rounded-full border-2 xs:border-3 border-white/30 overflow-hidden hover:scale-110 transition-all duration-300 shadow-lg"
                >
                  <img
                    src={imageUrl}
                    alt={`Community member ${i + 1}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      // Try backup images first
                      const backupImages = [
                        'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face',
                        'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop&crop=face',
                        'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop&crop=face',
                        'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=100&h=100&fit=crop&crop=face',
                        'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=100&h=100&fit=crop&crop=face',
                        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&crop=face'
                      ];
                      
                      if (!target.dataset.retried) {
                        target.dataset.retried = 'true';
                        target.src = backupImages[i];
                      } else {
                        // Create colorful avatar if all images fail
                        target.style.display = 'none';
                        const parent = target.parentElement;
                        if (parent) {
                          const colors = [
                            'from-blue-400 to-indigo-500',
                            'from-green-400 to-emerald-500',
                            'from-purple-400 to-violet-500',
                            'from-pink-400 to-rose-500',
                            'from-yellow-400 to-orange-500',
                            'from-cyan-400 to-teal-500'
                          ];
                          parent.innerHTML = `<div class="w-full h-full bg-gradient-to-br ${colors[i]} flex items-center justify-center text-white text-xs font-semibold">${String.fromCharCode(65 + i)}</div>`;
                        }
                      }
                    }}
                  />
                  {/* Online indicator */}
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 xs:w-4 xs:h-4 bg-green-400 rounded-full border-2 border-white shadow-sm"></div>
                </div>
              ))}
              {/* More indicator */}
              <div className="w-12 h-12 xs:w-16 xs:h-16 bg-white/10 backdrop-blur-sm rounded-full border-2 xs:border-3 border-white/30 flex items-center justify-center text-white font-semibold text-xs xs:text-sm shadow-lg hover:scale-110 transition-all duration-300">
                +144K
              </div>
            </div>
            
            <div className="text-white/90 text-center sm:text-left">
              <div className="text-xl xs:text-2xl font-bold">150,000+ Indians</div>
              <div className="text-white/70 text-sm xs:text-base">Connected Worldwide</div>
              <div className="flex items-center justify-center sm:justify-start gap-2 mt-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-xs xs:text-sm text-white/60">Active now</span>
              </div>
            </div>
          </div>

          {/* Call to Action - Clean Design */}
          <div className="pt-6 xs:pt-8">
            <button className="bg-gradient-to-r from-white to-gray-100 text-blue-600 px-6 xs:px-8 py-3 xs:py-4 rounded-xl xs:rounded-2xl font-semibold hover:from-gray-100 hover:to-white transition-all duration-300 hover:scale-105 shadow-lg min-h-[44px]">
              <span className="flex items-center gap-2">
                <Heart className="w-5 h-5" />
                Join Your Community
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

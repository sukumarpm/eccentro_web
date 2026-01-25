import { Users, Calendar, UtensilsCrossed, Wrench, Briefcase } from 'lucide-react';
import { useScrollAnimation, useStaggeredAnimation } from '../hooks/useScrollAnimation';

export default function Features() {
  const { elementRef: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { containerRef: featuresRef, visibleItems } = useStaggeredAnimation(5, 200);

  const features = [
    {
      icon: Users,
      title: 'Community & Groups',
      description: 'Connect with Indians in your city through interest-based groups. From professional networking to hobby clubs, find your tribe and build lasting friendships.',
      image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=600&h=400&fit=crop&crop=center',
      imageAlt: 'Diverse group of Indian professionals networking and connecting in a modern community setting',
      reverse: false
    },
    {
      icon: Calendar,
      title: 'Events & Announcements',
      description: 'Never miss a cultural celebration again. Stay updated with Diwali parties, Holi celebrations, professional meetups, and community gatherings in your area.',
      image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=600&h=400&fit=crop&crop=center',
      imageAlt: 'Vibrant Indian cultural festival celebration with people enjoying traditional events and gatherings',
      reverse: true
    },
    {
      icon: UtensilsCrossed,
      title: 'Cloud Kitchen & Food Ordering',
      description: 'Craving authentic home-cooked Indian food? Order from verified home chefs and cloud kitchens that understand your taste buds and dietary preferences.',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=600&h=400&fit=crop&crop=center',
      imageAlt: 'Delicious Indian food dishes and spices showcasing authentic home-cooked meals from cloud kitchens',
      reverse: false
    },
    {
      icon: Wrench,
      title: 'Local Services',
      description: 'Find trusted Indian electricians, plumbers, tutors, and drivers who understand your needs. All service providers are community-verified for your peace of mind.',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop&crop=center',
      imageAlt: 'Professional service provider working with tools and equipment, helping community members',
      reverse: true
    },
    {
      icon: Briefcase,
      title: 'Business & Vendor Platform',
      description: 'Turn your skills into income. Whether you\'re a chef, tutor, or service provider, start your own business and serve the Indian community abroad.',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop&crop=center',
      imageAlt: 'Small business owner and vendor managing their shop and serving customers in their local community',
      reverse: false
    }
  ];

  return (
    <section id="features" className="section-padding bg-black">
      <div className="container-responsive">
        {/* Section Header */}
        <div 
          ref={headerRef}
          className={`text-center mb-12 xs:mb-16 sm:mb-20 transition-all duration-1000 ${
            headerVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-blue-600/20 backdrop-blur-sm px-3 xs:px-4 py-1.5 xs:py-2 rounded-full border border-blue-500/30 mb-4 xs:mb-6">
            <Users className="w-3 h-3 xs:w-4 xs:h-4 text-blue-400" />
            <span className="text-xs xs:text-sm font-medium text-blue-100">Everything You Need</span>
          </div>

          <h2 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 xs:mb-6 leading-tight">
            <span className="block">Features Built for</span>
            <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Indian Communities
            </span>
          </h2>
          
          <p className="text-base xs:text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed px-4 xs:px-0">
            Everything you need to stay connected, find services, and build meaningful relationships in your new home.
          </p>
        </div>

        {/* Features List - Smooth Scroll Animations */}
        <div 
          ref={featuresRef}
          className="space-y-16 xs:space-y-20 sm:space-y-24 lg:space-y-32"
        >
          {features.map((feature, index) => (
            <div
              key={index}
              className={`grid lg:grid-cols-2 gap-8 xs:gap-12 sm:gap-16 lg:gap-20 items-center transition-all duration-1000 ${
                feature.reverse ? 'lg:grid-flow-col-dense' : ''
              } ${
                visibleItems[index] 
                  ? 'animate-smooth-reveal' 
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ 
                transitionDelay: visibleItems[index] ? `${index * 200}ms` : '0ms' 
              }}
            >
              {/* Content */}
              <div className={`space-y-6 xs:space-y-8 ${feature.reverse ? 'lg:col-start-2' : ''}`}>
                <div className="inline-flex items-center gap-3 xs:gap-4 bg-blue-600/10 backdrop-blur-sm px-4 xs:px-6 py-2 xs:py-3 rounded-full border border-blue-500/20">
                  <feature.icon className="w-4 h-4 xs:w-5 xs:h-5 text-blue-400" />
                  <span className="text-xs xs:text-sm font-medium text-blue-100">Feature</span>
                </div>

                <h3 className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                  {feature.title}
                </h3>
                
                <p className="text-base xs:text-lg sm:text-xl text-gray-300 leading-relaxed max-w-lg">
                  {feature.description}
                </p>

                <div className="pt-2 xs:pt-4">
                  <button className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium transition-colors group text-sm xs:text-base">
                    Learn More
                    <svg className="w-4 h-4 xs:w-5 xs:h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Visual - Real Images */}
              <div className={`relative ${feature.reverse ? 'lg:col-start-1' : ''}`}>
                <div className="relative aspect-[4/3] xs:aspect-[3/2] sm:aspect-[4/3] lg:aspect-[3/2] rounded-3xl overflow-hidden bg-gradient-to-br from-blue-900/20 to-cyan-900/20 backdrop-blur-sm border border-white/10">
                  {/* Real Image Display */}
                  <img
                    src={feature.image}
                    alt={feature.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      // Backup images for each feature
                      const backupImages = [
                        'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop&crop=center', // Community
                        'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&h=400&fit=crop&crop=center', // Events
                        'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&h=400&fit=crop&crop=center', // Food - Indian dishes
                        'https://images.unsplash.com/photo-1609592806596-4b8b5b1b8b1b?w=600&h=400&fit=crop&crop=center', // Services - handyman
                        'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop&crop=center'  // Business - shop/retail
                      ];
                      
                      if (!target.dataset.retried) {
                        target.dataset.retried = 'true';
                        target.src = backupImages[index];
                      } else {
                        // Create feature-specific fallback
                        target.style.display = 'none';
                        const parent = target.parentElement;
                        if (parent) {
                          const fallbackContent = [
                            { icon: '👥', title: 'Community & Groups', color: 'from-blue-500 to-indigo-600' },
                            { icon: '🎉', title: 'Events & Announcements', color: 'from-purple-500 to-pink-600' },
                            { icon: '🍛', title: 'Cloud Kitchen & Food', color: 'from-orange-500 to-red-600' },
                            { icon: '🔧', title: 'Local Services', color: 'from-green-500 to-teal-600' },
                            { icon: '💼', title: 'Business & Vendor', color: 'from-gray-500 to-slate-600' }
                          ];
                          const content = fallbackContent[index];
                          parent.innerHTML = `
                            <div class="w-full h-full flex items-center justify-center bg-gradient-to-br ${content.color}">
                              <div class="text-center p-8">
                                <div class="text-6xl mb-4">${content.icon}</div>
                                <div class="text-white font-semibold text-lg">${content.title}</div>
                                <div class="text-white/80 text-sm mt-2">Feature Image</div>
                              </div>
                            </div>
                          `;
                        }
                      }
                    }}
                  />
                  
                  {/* Gradient overlay for better text readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent rounded-3xl"></div>
                </div>

                {/* Floating elements for visual interest */}
                <div className="absolute -top-2 xs:-top-4 -right-2 xs:-right-4 w-8 h-8 xs:w-12 xs:h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full opacity-20 blur-xl animate-float-gentle"></div>
                <div className="absolute -bottom-2 xs:-bottom-4 -left-2 xs:-left-4 w-6 h-6 xs:w-8 xs:h-8 sm:w-12 sm:h-12 bg-gradient-to-br from-cyan-400 to-blue-400 rounded-full opacity-30 blur-lg animate-float-gentle" style={{ animationDelay: '1s' }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
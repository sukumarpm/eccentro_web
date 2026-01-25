import { Heart, Home, Utensils } from 'lucide-react';
import ImageWithFallback from '../components/ImageWithFallback';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function AppOverview() {
  const { elementRef: contentRef, isVisible: contentVisible } = useScrollAnimation();
  const { elementRef: imageRef, isVisible: imageVisible } = useScrollAnimation({ threshold: 0.2 });

  const fallbackIllustration = (
    <div className="aspect-square bg-gradient-to-br from-blue-100 via-indigo-100 to-cyan-100 rounded-3xl p-8 shadow-lg flex items-center justify-center">
      <div className="text-center space-y-4">
        <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full mx-auto flex items-center justify-center">
          <Heart className="w-10 h-10 text-white" />
        </div>
        <div className="space-y-2">
          <div className="text-lg font-semibold text-gray-900">Global Community</div>
          <div className="text-sm text-gray-600">Connected Across Continents</div>
        </div>
      </div>
    </div>
  );

  return (
    <section className="section-padding bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/3 left-1/4 w-40 h-40 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/4 w-32 h-32 bg-cyan-400 rounded-full blur-2xl"></div>
      </div>

      <div className="container-responsive relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content - Clean Layout with Animation */}
          <div 
            ref={contentRef}
            className={`space-y-8 xs:space-y-10 transition-all duration-1000 ${
              contentVisible ? 'animate-slide-in-left' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="space-y-6">
              <h2 className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Building Bridges,
                <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Creating Home
                </span>
              </h2>
              
              <div className="space-y-4 text-base xs:text-lg sm:text-xl text-gray-300 leading-relaxed">
                <p>
                  Every journey begins with a single step. For millions of Indians living abroad, 
                  that step often feels like a leap into the unknown.
                </p>
                
                <p>
                  <strong className="text-white">We understand that feeling.</strong> The longing for familiar flavors, 
                  trusted connections, and the warmth of community that feels like home.
                </p>
                
                <p>
                  Eccentro isn't just an app—it's your digital neighborhood where culture thrives, 
                  connections flourish, and every interaction brings you closer to home.
                </p>
              </div>
            </div>

            {/* Key Points - Clean Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                {
                  icon: Heart,
                  title: 'Cultural Roots',
                  description: 'Stay connected to your heritage'
                },
                {
                  icon: Home,
                  title: 'Trusted Network',
                  description: 'Find reliable services and faces'
                },
                {
                  icon: Utensils,
                  title: 'Authentic Living',
                  description: 'Experience genuine traditions'
                }
              ].map((point, index) => (
                <div
                  key={index}
                  className="text-center sm:text-left p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:bg-white/10 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl flex items-center justify-center mx-auto sm:mx-0 mb-4 shadow-lg">
                    <point.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-white mb-2 text-lg">{point.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{point.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Visual - Clean Design with Animation */}
          <div 
            ref={imageRef}
            className={`relative transition-all duration-1000 ${
              imageVisible ? 'animate-slide-in-right' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=600&fit=crop&crop=center"
                alt="Indian community gathering and cultural celebration"
                fallback={fallbackIllustration}
                className="aspect-square rounded-3xl shadow-2xl w-full object-cover"
              />

              {/* Floating Elements - Clean Design */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg flex items-center justify-center animate-float-gentle border border-white/20">
                <Home className="w-8 h-8 text-blue-400" />
              </div>
              
              <div className="absolute -bottom-4 -left-4 w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg flex items-center justify-center animate-float-gentle border border-white/20" style={{ animationDelay: '1s' }}>
                <Utensils className="w-7 h-7 text-cyan-400" />
              </div>

              {/* Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 via-transparent to-transparent rounded-3xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
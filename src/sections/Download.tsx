import { Smartphone, Apple, Star } from 'lucide-react';

export default function Download() {
  const handleAppStoreClick = () => {
    // In a real app, these would link to actual app stores
    window.open('https://apps.apple.com', '_blank');
  };

  const handlePlayStoreClick = () => {
    window.open('https://play.google.com', '_blank');
  };

  return (
    <section id="download" className="section-padding bg-gradient-to-br from-black to-gray-900 relative overflow-hidden">
      {/* Simplified Background Elements with Blue Accents */}
      <div className="absolute inset-0 opacity-15">
        <div className="absolute top-1/4 right-1/4 w-24 h-24 xs:w-32 xs:h-32 sm:w-48 sm:h-48 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/4 w-24 h-24 xs:w-32 xs:h-32 sm:w-48 sm:h-48 bg-cyan-400 rounded-full blur-3xl"></div>
      </div>

      {/* Additional gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>

      <div className="relative container-responsive">
        <div className="text-center space-y-6 xs:space-y-8 sm:space-y-12">
          {/* Compact Header - Mobile Optimized */}
          <div className="space-y-4 xs:space-y-6">
            <div className="inline-flex items-center gap-2 bg-blue-600/20 backdrop-blur-sm px-3 xs:px-4 py-1.5 xs:py-2 rounded-full border border-blue-500/30">
              <Star className="w-3 h-3 xs:w-4 xs:h-4 text-blue-400" />
              <span className="text-xs xs:text-sm font-medium text-blue-100">Join the Community</span>
            </div>

            <h2 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
              Ready to Connect?
            </h2>
            
            <p className="text-base xs:text-lg sm:text-xl text-gray-300 max-w-xl mx-auto px-4 xs:px-0">
              Join thousands of Indians worldwide. Download Eccentro and discover your community.
            </p>
          </div>

          {/* App Store Buttons - Fully Responsive */}
          <div className="flex flex-col xs:flex-row gap-3 xs:gap-4 justify-center items-center max-w-sm xs:max-w-none mx-auto">
            <button 
              onClick={handleAppStoreClick}
              className="flex items-center gap-2 xs:gap-3 bg-white text-gray-900 px-4 xs:px-5 sm:px-6 py-2.5 xs:py-3 sm:py-3.5 rounded-lg xs:rounded-xl hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg w-full xs:w-auto touch-target"
            >
              <Apple className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6" />
              <div className="text-left">
                <div className="text-xs xs:text-xs sm:text-sm text-gray-600">Download on</div>
                <div className="text-sm xs:text-base sm:text-lg font-semibold -mt-0.5">App Store</div>
              </div>
            </button>

            <button 
              onClick={handlePlayStoreClick}
              className="flex items-center gap-2 xs:gap-3 bg-white text-gray-900 px-4 xs:px-5 sm:px-6 py-2.5 xs:py-3 sm:py-3.5 rounded-lg xs:rounded-xl hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg w-full xs:w-auto touch-target"
            >
              <Smartphone className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6" />
              <div className="text-left">
                <div className="text-xs xs:text-xs sm:text-sm text-gray-600">Get it on</div>
                <div className="text-sm xs:text-base sm:text-lg font-semibold -mt-0.5">Google Play</div>
              </div>
            </button>
          </div>

          {/* Stats - Mobile Optimized */}
          <div className="grid grid-cols-2 xs:grid-cols-3 gap-4 xs:gap-6 sm:gap-8 max-w-2xl mx-auto pt-4 xs:pt-6 sm:pt-8">
            <div className="text-center">
              <div className="text-2xl xs:text-3xl sm:text-4xl font-bold text-white mb-1 xs:mb-2">150K+</div>
              <div className="text-xs xs:text-sm text-gray-400">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-2xl xs:text-3xl sm:text-4xl font-bold text-white mb-1 xs:mb-2">50+</div>
              <div className="text-xs xs:text-sm text-gray-400">Cities</div>
            </div>
            <div className="text-center col-span-2 xs:col-span-1">
              <div className="text-2xl xs:text-3xl sm:text-4xl font-bold text-white mb-1 xs:mb-2">4.8★</div>
              <div className="text-xs xs:text-sm text-gray-400">App Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
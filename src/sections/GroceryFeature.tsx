import { Camera, CheckCircle, Truck, Star } from 'lucide-react';
import ImageWithFallback from '../components/ImageWithFallback';
import GroceryIllustration from '../components/illustrations/GroceryIllustration';

export default function GroceryFeature() {
  const steps = [
    {
      icon: Camera,
      title: 'Create Your List',
      description: 'Type manually or simply upload a photo of your grocery list'
    },
    {
      icon: CheckCircle,
      title: 'Vendor Confirms',
      description: 'Local vendors review and confirm item availability with pricing'
    },
    {
      icon: Truck,
      title: 'Cash on Delivery',
      description: 'Get fresh groceries delivered to your door, pay when you receive'
    }
  ];

  return (
    <section className="section-padding bg-gradient-to-br from-black to-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-cyan-400 rounded-full blur-2xl"></div>
      </div>

      <div className="container-responsive relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content - Clean Layout */}
          <div className="space-y-8 xs:space-y-10">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-blue-600/20 backdrop-blur-sm px-4 py-2 rounded-full border border-blue-500/30">
                <Star className="w-4 h-4 text-blue-400" />
                <span className="text-sm font-semibold text-blue-100">Community Favorite</span>
              </div>

              <h2 className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Smart Shopping,
                <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Made Simple
                </span>
              </h2>
              
              <p className="text-base xs:text-lg sm:text-xl text-gray-300 leading-relaxed max-w-lg">
                Transform your grocery shopping experience. From photo recognition to doorstep delivery, 
                we've reimagined how you get the ingredients that make your house feel like home.
              </p>
            </div>

            {/* Steps Timeline - Clean Design */}
            <div className="space-y-6">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className="flex gap-4 p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:bg-white/10 transition-all duration-300"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-lg">
                      <step.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Benefits Grid - Clean Layout */}
            <div className="grid grid-cols-2 gap-4 pt-6">
              {[
                'AI-powered recognition',
                'Verified local vendors',
                'Transparent pricing',
                'Same-day delivery'
              ].map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 p-3 bg-green-500/10 rounded-lg border border-green-500/20"
                >
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span className="text-gray-300 text-sm">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual - Clean Design */}
          <div className="relative">
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&h=800&fit=crop&crop=center"
                alt="Smart grocery shopping with mobile app and fresh Indian groceries"
                fallback={
                  <div className="aspect-[3/4] bg-gradient-to-br from-blue-600/20 to-indigo-600/20 rounded-3xl p-8 shadow-2xl border border-blue-500/30 flex items-center justify-center">
                    <GroceryIllustration />
                  </div>
                }
                className="aspect-[3/4] rounded-3xl shadow-2xl object-cover"
              />
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full opacity-30 blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-400 rounded-full opacity-40 blur-lg"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
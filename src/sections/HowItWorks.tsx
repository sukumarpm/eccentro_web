import { Download, Users, Search, ShoppingCart, TrendingUp } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: Download,
      title: 'Download the App',
      description: 'Get started in seconds from App Store or Play Store'
    },
    {
      icon: Users,
      title: 'Join Your Community',
      description: 'Connect with Indians in your city or country'
    },
    {
      icon: Search,
      title: 'Discover Services & Food',
      description: 'Browse local services and authentic Indian cuisine'
    },
    {
      icon: ShoppingCart,
      title: 'Create Lists or Book',
      description: 'Send grocery lists or book services instantly'
    },
    {
      icon: TrendingUp,
      title: 'Grow Your Network',
      description: 'Expand connections and build your business'
    }
  ];

  return (
    <section id="how-it-works" className="section-padding bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/3 left-1/3 w-48 h-48 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/3 w-32 h-32 bg-cyan-400 rounded-full blur-2xl"></div>
      </div>

      <div className="container-responsive relative z-10">
        {/* Section Header - Clean Design */}
        <div className="text-center mb-12 xs:mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-full mb-6">
            <TrendingUp className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-600">Simple Process</span>
          </div>
          
          <h2 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            How It Works
          </h2>
          
          <p className="text-base xs:text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Get started with Eccentro in five simple steps and join thousands of Indians worldwide
          </p>
        </div>

        {/* Steps Container */}
        <div className="relative">
          {/* Connection Line - Desktop Only */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-blue-400 to-blue-600 transform -translate-y-1/2 rounded-full opacity-20"></div>

          {/* Steps Grid - Responsive */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 xs:gap-8 lg:gap-6 relative">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-white rounded-3xl p-6 xs:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-center h-full border border-gray-100 group">
                  {/* Step Number Badge */}
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg z-10">
                    {index + 1}
                  </div>

                  {/* Icon Container */}
                  <div className="w-16 h-16 xs:w-20 xs:h-20 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl xs:rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <step.icon className="w-8 h-8 xs:w-10 xs:h-10 text-white" />
                  </div>

                  {/* Content */}
                  <div className="space-y-3">
                    <h3 className="text-lg xs:text-xl font-bold text-gray-900">
                      {step.title}
                    </h3>
                    <p className="text-sm xs:text-base text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Hover Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-50/50 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 xs:mt-20 sm:mt-24">
          <p className="text-gray-600 mb-4">Ready to get started?</p>
          <div className="inline-flex items-center gap-2 text-blue-600 font-medium hover:text-blue-700 transition-colors cursor-pointer">
            <span>Download Eccentro now</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

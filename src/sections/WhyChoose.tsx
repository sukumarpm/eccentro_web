import { Shield, Globe2, Zap } from 'lucide-react';

export default function WhyChoose() {
  const reasons = [
    {
      icon: Shield,
      title: 'Trusted Community',
      description: 'Join thousands of verified Indians who trust Eccentro for their daily needs and authentic connections'
    },
    {
      icon: Globe2,
      title: 'Designed for Indians Abroad',
      description: 'Built specifically for the Indian diaspora with features that understand your culture and needs'
    },
    {
      icon: Zap,
      title: 'Simple, Fast & Secure',
      description: 'Intuitive interface with bank-level security to protect your data and privacy'
    }
  ];

  return (
    <section className="section-padding bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-cyan-400 rounded-full blur-2xl"></div>
      </div>

      <div className="container-responsive relative z-10">
        {/* Section Header - Clean Design */}
        <div className="text-center mb-12 xs:mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-full mb-6">
            <Shield className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-600">Why Choose Us</span>
          </div>
          
          <h2 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Why Choose <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">Eccentro</span>
          </h2>
          
          <p className="text-base xs:text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Discover what makes Eccentro the trusted choice for Indians worldwide
          </p>
        </div>

        {/* Reasons Grid - Clean Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 xs:gap-12">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="text-center group"
            >
              <div className="relative mb-8">
                {/* Icon Container - Clean Design */}
                <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-700 rounded-3xl flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <reason.icon className="w-10 h-10 text-white" />
                </div>
                
                {/* Background Glow */}
                <div className="absolute inset-0 w-20 h-20 bg-blue-600/20 rounded-3xl blur-xl mx-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-xl xs:text-2xl font-bold text-gray-900">
                  {reason.title}
                </h3>
                <p className="text-gray-600 leading-relaxed max-w-sm mx-auto">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA - Clean Design */}
        <div className="text-center mt-16 xs:mt-20 sm:mt-24">
          <div className="inline-flex items-center gap-2 text-blue-600 font-medium">
            <span>Ready to join our community?</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

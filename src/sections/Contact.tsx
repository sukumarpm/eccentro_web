import ContactForm from '../components/ContactForm';
import NewsletterSignup from '../components/NewsletterSignup';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Office Location',
      details: ['Dubai, UAE', 'Riyadh, Saudi Arabia']
    },
    {
      icon: Phone,
      title: 'Phone',
      details: ['+971 4 123 4567', '+966 11 123 4567']
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['hello@eccentro.com', 'support@eccentro.com']
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: ['Mon - Fri: 9:00 AM - 6:00 PM', 'Sat - Sun: 10:00 AM - 4:00 PM']
    }
  ];

  return (
    <section id="contact" className="py-responsive bg-gradient-to-b from-white to-gray-50">
      <div className="container-responsive">
        {/* Section Header - Clean & Centered */}
        <div className="text-center mb-12 xs:mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-full mb-6">
            <Mail className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-600">Get in Touch</span>
          </div>
          
          <h2 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Contact Us
          </h2>
          
          <p className="text-base xs:text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        {/* Contact Grid - Clean Layout */}
        <div className="grid lg:grid-cols-2 gap-12 xs:gap-16 lg:gap-20 mb-16 xs:mb-20 sm:mb-24">
          {/* Contact Form */}
          <div className="order-2 lg:order-1">
            <ContactForm />
          </div>

          {/* Contact Information */}
          <div className="order-1 lg:order-2 space-y-8">
            <div>
              <h3 className="text-xl xs:text-2xl font-bold text-gray-900 mb-6 xs:mb-8">Contact Information</h3>
              <div className="space-y-4 xs:space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex gap-4 p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
                    <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-2">{info.title}</h4>
                      {info.details.map((detail, i) => (
                        <p key={i} className="text-sm text-gray-600 leading-relaxed">{detail}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl h-64 sm:h-80 flex items-center justify-center border border-gray-200">
              <div className="text-center text-gray-500">
                <MapPin className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p className="text-base font-medium">Interactive Map</p>
                <p className="text-sm">Coming Soon</p>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Section - Clean Design */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-3xl p-8 xs:p-12 sm:p-16 text-center text-white relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-32 translate-x-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full translate-y-24 -translate-x-24"></div>
          </div>
          
          <div className="relative z-10">
            <h3 className="text-2xl xs:text-3xl sm:text-4xl font-bold mb-4">Stay Updated</h3>
            <p className="text-base xs:text-lg text-blue-100 mb-8 max-w-2xl mx-auto leading-relaxed">
              Get the latest updates about new features, community events, and exclusive content delivered to your inbox.
            </p>
            <div className="flex justify-center">
              <NewsletterSignup />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
import { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import Button from './Button';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  if (isSubmitted) {
    return (
      <div className="bg-white rounded-xl xs:rounded-2xl p-6 xs:p-8 shadow-lg text-center animate-fade-in">
        <CheckCircle className="w-12 h-12 xs:w-16 xs:h-16 text-green-500 mx-auto mb-3 xs:mb-4" />
        <h3 className="text-xl xs:text-2xl font-bold text-gray-900 mb-2">Message Sent!</h3>
        <p className="text-gray-600 text-sm xs:text-base">We'll get back to you within 24 hours.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl xs:rounded-2xl p-6 xs:p-8 shadow-lg">
      <h3 className="text-xl xs:text-2xl font-bold text-gray-900 mb-6 xs:mb-8">Get in Touch</h3>
      
      <form onSubmit={handleSubmit} className="space-y-4 xs:space-y-6">
        {/* Name Field */}
        <div>
          <label htmlFor="name" className="block text-sm xs:text-base font-medium text-gray-700 mb-2">
            Full Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="form-input"
            placeholder="Enter your full name"
          />
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="email" className="block text-sm xs:text-base font-medium text-gray-700 mb-2">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="form-input"
            placeholder="Enter your email address"
          />
        </div>

        {/* Message Field */}
        <div>
          <label htmlFor="message" className="block text-sm xs:text-base font-medium text-gray-700 mb-2">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={4}
            className="form-textarea"
            placeholder="Tell us how we can help you..."
          />
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          variant="primary"
          disabled={isSubmitting}
          className="w-full px-6 xs:px-8 py-3 xs:py-4 text-sm xs:text-base bg-[#0063FF] text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px]"
        >
          {isSubmitting ? (
            <div className="flex items-center justify-center gap-2 xs:gap-3">
              <div className="w-4 h-4 xs:w-5 xs:h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              Sending...
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2 xs:gap-3">
              <Send className="w-4 h-4 xs:w-5 xs:h-5" />
              Send Message
            </div>
          )}
        </Button>
      </form>
    </div>
  );
}
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            Full Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0063FF] focus:border-transparent transition-all duration-200 text-sm"
            placeholder="Enter your full name"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0063FF] focus:border-transparent transition-all duration-200 text-sm"
            placeholder="Enter your email"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0063FF] focus:border-transparent transition-all duration-200 resize-none text-sm"
            placeholder="Tell us how we can help you..."
          />
        </div>

        <Button
          variant="primary"
          className={`w-full flex items-center justify-center gap-2 text-sm px-4 py-2 ${
            isSubmitting ? 'opacity-75 cursor-not-allowed' : ''
          }`}
          onClick={() => {}}
        >
          {isSubmitting ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Send Message
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
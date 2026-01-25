import { useState } from 'react';
import { Mail, CheckCircle } from 'lucide-react';

export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSubmitting(false);
    setIsSubscribed(true);
    
    // Reset after 3 seconds
    setTimeout(() => {
      setIsSubscribed(false);
      setEmail('');
    }, 3000);
  };

  if (isSubscribed) {
    return (
      <div className="flex items-center gap-2 xs:gap-3 text-green-400 animate-fade-in">
        <CheckCircle className="w-5 h-5 xs:w-6 xs:h-6" />
        <span className="font-medium text-sm xs:text-base">Successfully subscribed!</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col xs:flex-row gap-3 xs:gap-4 w-full max-w-md mx-auto">
      <div className="relative flex-1">
        <Mail className="absolute left-3 xs:left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 xs:w-5 xs:h-5 text-gray-400" />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
          className="w-full pl-10 xs:pl-12 pr-3 xs:pr-4 py-3 xs:py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg xs:rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-white/30 text-sm xs:text-base min-h-[44px]"
        />
      </div>
      <button
        type="submit"
        disabled={isSubmitting || !email}
        className="px-4 xs:px-6 py-3 xs:py-4 bg-white text-blue-600 rounded-lg xs:rounded-xl font-semibold hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm xs:text-base min-h-[44px] mobile-full"
      >
        {isSubmitting ? (
          <div className="flex items-center justify-center gap-2">
            <div className="w-4 h-4 border-2 border-blue-600/30 border-t-blue-600 rounded-full animate-spin"></div>
            <span className="hidden xs:inline">Subscribing...</span>
          </div>
        ) : (
          'Subscribe'
        )}
      </button>
    </form>
  );
}
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#0063FF] focus:border-transparent transition-all duration-200"
        />
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className={`px-6 py-3 bg-[#0063FF] text-white rounded-xl font-medium transition-all duration-200 hover:bg-[#0052d4] focus:ring-2 focus:ring-[#0063FF] focus:ring-offset-2 ${
          isSubmitting ? 'opacity-75 cursor-not-allowed' : 'hover:scale-105'
        }`}
      >
        {isSubmitting ? (
          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
        ) : (
          'Subscribe'
        )}
      </button>
    </form>
  );
}
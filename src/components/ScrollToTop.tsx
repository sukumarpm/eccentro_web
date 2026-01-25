import { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  if (!isVisible) {
    return null;
  }

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-8 right-8 z-50 w-12 h-12 bg-[#0063FF] text-white rounded-full shadow-lg hover:bg-[#0052d4] hover:scale-110 transition-all duration-300 focus:ring-2 focus:ring-[#0063FF] focus:ring-offset-2 no-print"
      aria-label="Scroll to top"
    >
      <ChevronUp className="w-6 h-6 mx-auto" />
    </button>
  );
}
import { useEffect } from 'react';
import Navigation from './components/Navigation';
import ScrollToTop from './components/ScrollToTop';
import Hero from './sections/Hero';
import AppOverview from './sections/AppOverview';
import Features from './sections/Features';
import GroceryFeature from './sections/GroceryFeature';
import GlobalConnection from './sections/GlobalConnection';
import Download from './sections/Download';
import Footer from './sections/Footer';
import { preloadAllImages } from './utils/imagePreloader';

function App() {
  // Preload all images on app start
  useEffect(() => {
    preloadAllImages();
  }, []);

  return (
    <div className="min-h-screen bg-black">
      <Navigation />
      
      {/* Hero Section */}
      <Hero />
      
      {/* Main Content Sections - Seamless Flow */}
      <AppOverview />
      <Features />
      <GroceryFeature />
      <GlobalConnection />
      <Download />
      <Footer />
      
      <ScrollToTop />
    </div>
  );
}

export default App;

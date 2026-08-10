import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Navigation from './components/Navigation';
import ScrollToTop from './components/ScrollToTop';
import AppOverview from './sections/AppOverview';
import Download from './sections/Download';
import Features from './sections/Features';
import Footer from './sections/Footer';
import GlobalConnection from './sections/GlobalConnection';
import GroceryFeature from './sections/GroceryFeature';
import Hero from './sections/Hero';
import PaymentCancelled from './sections/PaymentCancelled';
import PaymentSuccess from './sections/PaymentSuccess';

function App() {
  return (
    <Router>
      <Routes>
        {/* Your Main Landing Page */}
        <Route path="/" element={
          <div className="min-h-screen bg-black">
            <Navigation />
            <Hero />
            <AppOverview />
            <Features />
            <GroceryFeature />
            <GlobalConnection />
            <Download />
            <Footer />
            <ScrollToTop />
          </div>
        } />

        {/* Payment Result Pages */}
        <Route path="/payment-success" element={<PaymentSuccess />} />
        <Route path="/payment-cancelled" element={<PaymentCancelled />} />
      </Routes>
    </Router>
  );
}

export default App;

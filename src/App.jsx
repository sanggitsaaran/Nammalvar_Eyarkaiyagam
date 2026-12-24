import AdminLogin from './pages/AdminLogin';
import { useEffect } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import FeatureSection from "./components/FeatureSection";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import OrderingSection from "./components/OrderingSection";
import Testimonials from "./components/Testimonials";
import PhilosophySection from "./components/PhilosophySection";
import ProductsPage from './pages/ProductsPage';
import CartPage from './pages/CartPage';

const HomePageLayout = () => {
  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto pt-20 px-3 sm:px-6">
        <HeroSection />
        <FeatureSection />
        <PhilosophySection />
        <OrderingSection />
        <Testimonials />
        <Footer />
      </div>
    </>
  );
};

const App = () => {
  const location = useLocation();
  useEffect(() => {
    const section = document.getElementById(location.hash.slice(1));
    if (section) section.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [location]);

  return (
    <CartProvider>
      <Routes>
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/" element={<HomePageLayout />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </CartProvider>
  );
};

export default App;

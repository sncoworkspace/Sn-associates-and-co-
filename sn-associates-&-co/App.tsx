
import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Layout from './components/Layout';
import { Toaster, toast } from 'react-hot-toast';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Testimonials = lazy(() => import('./pages/Testimonials'));
const Contact = lazy(() => import('./pages/Contact'));
const BookConsultation = lazy(() => import('./pages/BookConsultation'));
const News = lazy(() => import('./pages/News'));
const Store = lazy(() => import('./pages/Store'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Checkout = lazy(() => import('./pages/Checkout'));
const Login = lazy(() => import('./pages/Login'));
const MyLearning = lazy(() => import('./pages/MyLearning'));
const Cart = lazy(() => import('./pages/Cart'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const OrderSuccess = lazy(() => import('./pages/OrderSuccess'));
const Careers = lazy(() => import('./pages/Careers'));
const SnacAcademy = lazy(() => import('./pages/SnacAcademy'));
const Enrollment = lazy(() => import('./pages/Enrollment'));
const ResetPassword = lazy(() => import('./pages/ResetPassword'));
const Resources = lazy(() => import('./pages/Resources'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsOfService = lazy(() => import('./pages/TermsOfService'));
const Disclaimer = lazy(() => import('./pages/Disclaimer'));
const AuthCallback = lazy(() => import('./pages/AuthCallback'));

// ScrollToTop component to ensure view resets on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

// Handles Supabase authentication redirects within a Hash Router
const AuthHashHandler = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const hash = window.location.hash;

    // Supabase error redirects look like #error=access_denied&error_code=otp_expired...
    if (hash.includes('error=')) {
      const params = new URLSearchParams(hash.slice(1));
      const errorDesc = params.get('error_description') || 'Authentication link is invalid or expired.';
      const friendlyError = decodeURIComponent(errorDesc.replace(/\+/g, ' '));
      toast.error(friendlyError);
      navigate('/login');
      return;
    }

    // Supabase success redirects for recovery
    if (hash.includes('type=recovery') || hash.includes('access_token=')) {
      toast.success("Authentication successful. Please set a new password.");
      setTimeout(() => navigate('/reset-password'), 200);
    }
  }, [navigate]);

  return null;
};

import { ErrorBoundary } from './components/ErrorBoundary';

const PageLoader = () => (
  <div className="min-h-[50vh] flex items-center justify-center bg-slate-50">
    <div className="h-10 w-10 rounded-full border-4 border-slate-200 border-t-blue-600 animate-spin" />
  </div>
);

const WithLayout = ({ children }: { children: React.ReactNode }) => (
  <Layout>{children}</Layout>
);

const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <Router>
        <ScrollToTop />
        <AuthHashHandler />
        <Toaster position="top-right" />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Admin Route - No Layout */}
            <Route path="/admin" element={<AdminDashboard />} />

            {/* Standard Routes */}
            <Route path="/" element={<WithLayout><Home /></WithLayout>} />
            <Route path="/about" element={<WithLayout><About /></WithLayout>} />
            <Route path="/services" element={<WithLayout><Services /></WithLayout>} />
            <Route path="/services/tax" element={<WithLayout><Services /></WithLayout>} />
            <Route path="/services/audit" element={<WithLayout><Services /></WithLayout>} />
            <Route path="/services/gst" element={<WithLayout><Services /></WithLayout>} />
            <Route path="/testimonials" element={<WithLayout><Testimonials /></WithLayout>} />
            <Route path="/contact" element={<WithLayout><Contact /></WithLayout>} />
            <Route path="/news" element={<WithLayout><News /></WithLayout>} />
            <Route path="/blog" element={<WithLayout><News /></WithLayout>} />
            <Route path="/store" element={<WithLayout><Store /></WithLayout>} />
            <Route path="/product/:id" element={<WithLayout><ProductDetail /></WithLayout>} />
            <Route path="/cart" element={<WithLayout><Cart /></WithLayout>} />
            <Route path="/checkout" element={<WithLayout><Checkout /></WithLayout>} />
            <Route path="/login" element={<WithLayout><Login /></WithLayout>} />
            <Route path="/auth/callback" element={<WithLayout><AuthCallback /></WithLayout>} />
            <Route path="/my-learning" element={<WithLayout><MyLearning /></WithLayout>} />
            <Route path="/book-consultation" element={<WithLayout><BookConsultation /></WithLayout>} />
            <Route path="/resources" element={<WithLayout><Resources /></WithLayout>} />
            <Route path="/order-success" element={<WithLayout><OrderSuccess /></WithLayout>} />
            <Route path="/careers" element={<WithLayout><Careers /></WithLayout>} />
            <Route path="/snac-academy" element={<WithLayout><SnacAcademy /></WithLayout>} />
            <Route path="/enrollment" element={<WithLayout><Enrollment /></WithLayout>} />
            <Route path="/reset-password" element={<WithLayout><ResetPassword /></WithLayout>} />
            <Route path="/privacy-policy" element={<WithLayout><PrivacyPolicy /></WithLayout>} />
            <Route path="/terms-of-service" element={<WithLayout><TermsOfService /></WithLayout>} />
            <Route path="/disclaimer" element={<WithLayout><Disclaimer /></WithLayout>} />
            <Route path="*" element={<WithLayout><Home /></WithLayout>} />
          </Routes>
        </Suspense>
      </Router>
    </ErrorBoundary>
  );
};

export default App;

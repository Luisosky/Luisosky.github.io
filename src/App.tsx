import { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import ScrollToTop from './utils/ScrollToTop';
import { Layout } from './components/Layout';

const PAGE_EASE = [0.61, 1, 0.88, 1] as const;

const pageVariants: Variants = {
  initial: {
    opacity: 0,
    y: 20,
  },
  enter: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: PAGE_EASE,
    },
  },
  exit: {
    opacity: 0,
    y: 20,
    transition: {
      duration: 0.4,
      ease: PAGE_EASE,
    },
  },
};

const App = () => {
  const location = useLocation();
  const [showFooter, setShowFooter] = useState(false);

  useEffect(() => {
    setShowFooter(false);
    const timer = setTimeout(() => {
      setShowFooter(true);
    }, 600);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <Layout>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">
              <div
                className={
                  location.pathname === '/gallery'
                    ? 'max-w-4xl mx-auto px-4 sm:px-6 section'
                    : 'container-width section'
                }
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={location.pathname}
                    initial="initial"
                    animate="enter"
                    exit="exit"
                    variants={pageVariants}
                    onAnimationComplete={() => setShowFooter(true)}
                  >
                    <Routes location={location}>
                      <Route path="/" element={<Home />} />
                      <Route path="/about" element={<About />} />
                      <Route path="/gallery" element={<Gallery />} />
                      <Route path="/contact" element={<Contact />} />
                      <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                  </motion.div>
                </AnimatePresence>
              </div>
            </main>
            <AnimatePresence>
              {showFooter && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <Footer />
                </motion.div>
              )}
            </AnimatePresence>
            <ScrollToTop />
          </div>
        </Layout>
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;

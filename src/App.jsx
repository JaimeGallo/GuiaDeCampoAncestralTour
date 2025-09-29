import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { motion } from "framer-motion";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import PuebloDetail from "./pages/PuebloDetail";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import QueBuscamos from "./pages/QueBuscamos";
import { CartProvider } from "./context/CartContext";
import ErrorBoundary from "./components/common/ErrorBoundary";
import CartModal from "./components/common/CartModal";

function App() {
  return (
    <ErrorBoundary>
      <CartProvider>
        <Router
          future={{
            v7_startTransition: true,
            v7_relativeSplatPath: true,
          }}
        >
          <div className="min-h-screen bg-neutral-light">
            <Header />
            <motion.main
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/que-buscamos" element={<QueBuscamos />} />
                <Route path="/pueblo/:puebloName" element={<PuebloDetail />} />
                <Route path="/contacto" element={<Contact />} />
                <Route path="/blog" element={<Blog />} />
              </Routes>
            </motion.main>
            <Footer />
            <CartModal />
          </div>
        </Router>
      </CartProvider>
    </ErrorBoundary>
  );
}

export default App;

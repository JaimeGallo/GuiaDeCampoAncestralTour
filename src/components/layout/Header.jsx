import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingCart, MapPin, Phone } from "lucide-react";
import { useCart } from "../../context/CartContext";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { getTotalItems, toggleCart } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Inicio", path: "/#inicio", type: "section" },
    { name: "Pueblos", path: "/#pueblos", type: "section" },
    { name: "Experiencias", path: "/#experiencias", type: "section" },
    { name: "Blog", path: "/blog", type: "route" },
    { name: "Contacto", path: "/contacto", type: "route" },
  ];

  const isActive = (path, type) => {
    if (path === "/") return location.pathname === "/";
    if (type === "section") {
      // Para secciones, verificar si estamos en la página principal
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  const handleNavigation = (item) => {
    console.log("Navigating to section:", item);
    // Cerrar menú móvil si está abierto
    setIsMobileMenuOpen(false);

    // Si no estamos en la página principal, navegar primero
    if (location.pathname !== "/") {
      console.log("Not on home page, redirecting to:", item.path);
      navigate(item.path);
      return;
    }

    // Scroll suave a la sección
    const sectionId = item.path.replace("/#", "");
    console.log("Looking for section:", sectionId);

    // Buscar el elemento
    const element = document.getElementById(sectionId);
    console.log("Element found:", element);
    console.log(
      "All elements with ID:",
      document.querySelectorAll(`[id="${sectionId}"]`)
    );

    if (element) {
      // Scroll con offset para el header
      const headerHeight = 80;
      const elementPosition = element.offsetTop - headerHeight;

      console.log("Scrolling to position:", elementPosition);

      // Usar requestAnimationFrame para mejor rendimiento
      requestAnimationFrame(() => {
        window.scrollTo({
          top: Math.max(0, elementPosition),
          behavior: "smooth",
        });
      });
    } else {
      console.log("Section not found:", sectionId);
      console.log(
        "Available IDs on page:",
        Array.from(document.querySelectorAll("[id]")).map((el) => el.id)
      );

      // Intentar de nuevo después de un delay
      setTimeout(() => {
        const retryElement = document.getElementById(sectionId);
        console.log("Retry element found:", retryElement);
        if (retryElement) {
          const headerHeight = 80;
          const elementPosition = retryElement.offsetTop - headerHeight;
          window.scrollTo({
            top: Math.max(0, elementPosition),
            behavior: "smooth",
          });
        }
      }, 100);
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-xl shadow-2xl border-b border-primary-200"
          : "bg-gradient-to-b from-black/20 via-black/10 to-transparent backdrop-blur-md"
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <span
              className={`text-xl lg:text-2xl font-bold transition-colors duration-300 ${
                isScrolled ? "text-primary-700" : "text-white drop-shadow-2xl"
              }`}
            >
              Campo Ancestral
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) =>
              item.type === "section" ? (
                <button
                  key={item.name}
                  onClick={() => handleNavigation(item)}
                  className={`relative font-medium transition-all duration-300 px-3 py-2 rounded-lg ${
                    isActive(item.path, item.type)
                      ? "text-primary-700 bg-primary-100"
                      : isScrolled
                      ? "text-neutral-800 hover:text-primary-700 hover:bg-primary-50"
                      : "text-white hover:text-white hover:bg-white/20"
                  }`}
                >
                  {item.name}
                  {isActive(item.path, item.type) && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary-500"
                      initial={false}
                      transition={{
                        type: "spring",
                        bounce: 0.2,
                        duration: 0.6,
                      }}
                    />
                  )}
                </button>
              ) : (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`relative font-medium transition-all duration-300 px-3 py-2 rounded-lg ${
                    isActive(item.path, item.type)
                      ? "text-primary-600 bg-primary-50"
                      : isScrolled
                      ? "text-neutral-700 hover:text-primary-600 hover:bg-primary-50"
                      : "text-white/90 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {item.name}
                  {isActive(item.path, item.type) && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary-500"
                      initial={false}
                      transition={{
                        type: "spring",
                        bounce: 0.2,
                        duration: 0.6,
                      }}
                    />
                  )}
                </Link>
              )
            )}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-3">
            <button
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                isScrolled
                  ? "text-neutral-700 hover:text-primary-700 hover:bg-primary-50"
                  : "text-white hover:text-white hover:bg-white/20"
              }`}
            >
              <MapPin size={18} />
              <span className="text-sm font-medium">Ubicación</span>
            </button>
            <button
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                isScrolled
                  ? "text-neutral-700 hover:text-primary-700 hover:bg-primary-50"
                  : "text-white hover:text-white hover:bg-white/20"
              }`}
            >
              <Phone size={18} />
              <span className="text-sm font-medium">+57 300 123 4567</span>
            </button>
            <button
              onClick={toggleCart}
              className={`relative p-3 rounded-lg transition-all duration-300 ${
                isScrolled
                  ? "text-neutral-700 hover:text-primary-700 hover:bg-primary-50"
                  : "text-white hover:text-white hover:bg-white/20"
              }`}
            >
              <ShoppingCart size={20} />
              {getTotalItems() > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-accent-400 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center"
                >
                  {getTotalItems()}
                </motion.span>
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-white hover:text-primary-400 transition-colors"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white border-t border-gray-200"
          >
            <div className="container-custom py-4">
              <nav className="flex flex-col space-y-4">
                {navItems.map((item) =>
                  item.type === "section" ? (
                    <button
                      key={item.name}
                      onClick={() => handleNavigation(item)}
                      className={`font-medium transition-colors duration-200 text-left ${
                        isActive(item.path, item.type)
                          ? "text-primary-500"
                          : "text-neutral-dark hover:text-primary-500"
                      }`}
                    >
                      {item.name}
                    </button>
                  ) : (
                    <Link
                      key={item.name}
                      to={item.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`font-medium transition-colors duration-200 ${
                        isActive(item.path, item.type)
                          ? "text-primary-500"
                          : "text-neutral-dark hover:text-primary-500"
                      }`}
                    >
                      {item.name}
                    </Link>
                  )
                )}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <button
                    onClick={toggleCart}
                    className="flex items-center space-x-2 text-neutral-dark hover:text-primary-500 transition-colors"
                  >
                    <ShoppingCart size={20} />
                    <span>Carrito ({getTotalItems()})</span>
                  </button>
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;

import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Heart,
  ArrowUp,
} from "lucide-react";
import { useState, useEffect } from "react";

const Footer = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const footerLinks = {
    Pueblos: [
      { name: "La Unión", path: "/pueblo/la-union" },
      { name: "San Rafael", path: "/pueblo/san-rafael" },
      { name: "Guatapé", path: "/pueblo/guatape" },
      { name: "El Carmen de Viboral", path: "/pueblo/el-carmen-de-viboral" },
      { name: "Marinilla", path: "/pueblo/marinilla" },
      { name: "Guarne", path: "/pueblo/guarne" },
    ],
    Experiencias: [
      { name: "Tours Culturales", path: "/#tours" },
      { name: "Gastronomía", path: "/#gastronomia" },
      { name: "Artesanías", path: "/#artesanias" },
      { name: "Naturaleza", path: "/#naturaleza" },
    ],
    Soporte: [
      { name: "Contacto", path: "/contacto" },
      { name: "FAQ", path: "/faq" },
      { name: "Política de Privacidad", path: "/privacy" },
      { name: "Términos y Condiciones", path: "/terms" },
    ],
  };

  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "https://facebook.com" },
    { name: "Instagram", icon: Instagram, href: "https://instagram.com" },
    { name: "Twitter", icon: Twitter, href: "https://twitter.com" },
    { name: "YouTube", icon: Youtube, href: "https://youtube.com" },
  ];

  return (
    <footer className="bg-neutral-dark text-white">
      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-40 bg-primary-500 hover:bg-primary-600 text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>

      <div className="container-custom">
        {/* Main Footer Content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <h3 className="text-2xl font-bold text-gradient">
                Campo Ancestral
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Conectamos a visitantes con experiencias auténticas en pueblos
                ancestrales de Colombia, preservando tradiciones y promoviendo
                el turismo sostenible.
              </p>
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 bg-primary-500 hover:bg-primary-600 rounded-lg transition-colors duration-300"
                  >
                    <social.icon size={20} />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-4"
            >
              <h4 className="text-lg font-semibold text-primary-400">
                {title}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-gray-300 hover:text-primary-400 transition-colors duration-300"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="py-8 border-t border-gray-700"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center space-x-3">
              <MapPin className="text-primary-400" size={20} />
              <div>
                <p className="text-sm text-gray-400">Ubicación</p>
                <p className="text-gray-300">Antioquia, Colombia</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="text-primary-400" size={20} />
              <div>
                <p className="text-sm text-gray-400">Teléfono</p>
                <p className="text-gray-300">+57 300 123 4567</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Mail className="text-primary-400" size={20} />
              <div>
                <p className="text-sm text-gray-400">Email</p>
                <p className="text-gray-300">info@campoancestral.com</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="py-6 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0"
        >
          <p className="text-gray-400 text-sm">
            © 2024 Campo Ancestral Tour. Todos los derechos reservados.
          </p>
          <div className="flex items-center space-x-2 text-gray-400 text-sm">
            <span>Hecho con</span>
            <Heart className="text-accent-400" size={16} />
            <span>en Colombia</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;

import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  MapPin,
  Clock,
  Star,
  Users,
  Heart,
  ShoppingCart,
  Plus,
  Minus,
} from "lucide-react";
import { pueblos } from "../data/pueblos";
import { useCart } from "../context/CartContext";
import ImageGallery from "../components/common/ImageGallery";
import Tabs from "../components/common/Tabs";
import ProductCard from "../components/common/ProductCard";
import AccommodationCard from "../components/common/AccommodationCard";
import TransportCard from "../components/common/TransportCard";

const PuebloDetail = () => {
  const { puebloName } = useParams();
  const { addToCart } = useCart();
  const [activeTab, setActiveTab] = useState("experiencias");
  const [pueblo, setPueblo] = useState(null);

  useEffect(() => {
    const foundPueblo = pueblos.find((p) => p.id === puebloName);
    setPueblo(foundPueblo);
  }, [puebloName]);

  if (!pueblo) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-neutral-dark mb-4">
            Pueblo no encontrado
          </h2>
          <Link to="/" className="btn-primary">
            Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: "experiencias", label: "Experiencias", icon: "🎯" },
    { id: "alojamiento", label: "Alojamiento", icon: "🏠" },
    { id: "transporte", label: "Transporte", icon: "🚗" },
    { id: "marketplace", label: "Marketplace", icon: "🛒" },
  ];

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  return (
    <div className="min-h-screen bg-neutral-light">
      {/* Hero Section */}
      <section className="relative h-96 md:h-[500px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-secondary-400" />
        <div className="absolute inset-0 bg-black/30" />

        <div className="relative z-10 container-custom h-full flex items-center">
          <div className="text-white">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Link
                to="/"
                className="inline-flex items-center space-x-2 text-white/80 hover:text-white transition-colors mb-6"
              >
                <ArrowLeft size={20} />
                <span>Volver a pueblos</span>
              </Link>

              <h1 className="text-4xl md:text-6xl font-bold mb-4 text-shadow-lg">
                {pueblo.name}
              </h1>

              <p className="text-xl md:text-2xl text-white/90 mb-6 max-w-3xl">
                {pueblo.description}
              </p>

              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <Star className="text-secondary-400" size={18} />
                  <span>4.8 calificación</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="text-secondary-400" size={18} />
                  <span>1-2 días</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="text-secondary-400" size={18} />
                  <span>2-8 personas</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <Tabs
                tabs={tabs}
                activeTab={activeTab}
                onTabChange={setActiveTab}
                className="mb-8"
              />

              {/* Tab Content */}
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                {activeTab === "experiencias" && (
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-neutral-dark mb-4">
                      Experiencias en {pueblo.name}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {pueblo.experiences.map((experience, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                          className="card p-4 flex items-center space-x-3"
                        >
                          <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                            <span className="text-primary-500 font-bold">
                              {index + 1}
                            </span>
                          </div>
                          <span className="text-neutral-dark font-medium">
                            {experience}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "alojamiento" && (
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-neutral-dark mb-4">
                      Opciones de alojamiento
                    </h3>
                    <div className="space-y-4">
                      {pueblo.accommodations.map((accommodation, index) => (
                        <AccommodationCard
                          key={index}
                          accommodation={accommodation}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "transporte" && (
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-neutral-dark mb-4">
                      Opciones de transporte
                    </h3>
                    <div className="space-y-4">
                      {pueblo.transport.map((transport, index) => (
                        <TransportCard key={index} transport={transport} />
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "marketplace" && (
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-neutral-dark mb-4">
                      Productos locales
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {pueblo.products.map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          onAddToCart={handleAddToCart}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <div className="card p-6">
                  <h3 className="text-xl font-bold text-neutral-dark mb-4">
                    Reserva tu experiencia
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-neutral-dark mb-2">
                        Fecha de inicio
                      </label>
                      <input
                        type="date"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-neutral-dark mb-2">
                        Número de personas
                      </label>
                      <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                        <option value="1">1 persona</option>
                        <option value="2">2 personas</option>
                        <option value="3">3 personas</option>
                        <option value="4">4 personas</option>
                        <option value="5+">5+ personas</option>
                      </select>
                    </div>

                    <button className="w-full btn-primary">
                      Reservar experiencia
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PuebloDetail;

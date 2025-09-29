import { motion } from "framer-motion";
import { Play, Star, Users, MapPin, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import FondoImage from "../../assets/images/gallery/ACEQUIA.png";

const Hero = () => {
  const stats = [
    { icon: Users, value: "2,500+", label: "Visitantes" },
    { icon: Star, value: "4.9", label: "Calificación" },
    { icon: MapPin, value: "6", label: "Pueblos" },
  ];

  const scrollToNext = () => {
    const nextSection = document.getElementById("why-choose-us");
    nextSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Natural Overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full hero-background"
          style={{
            backgroundImage: `url(${FondoImage})`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-black/10 to-black/20" />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Natural Floating Elements */}
      <div className="absolute inset-0 z-10">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full ${
              i % 3 === 0
                ? "w-3 h-3 bg-white/30"
                : i % 3 === 1
                ? "w-1 h-1 bg-primary-300/40"
                : "w-2 h-2 bg-secondary-300/30"
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              opacity: [0.1, 0.6, 0.1],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-20 container-custom text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6"
          >
            <Star className="text-secondary-400" size={16} />
            <span className="text-sm font-medium">Experiencias auténticas</span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6"
          >
            <span className="block text-white drop-shadow-2xl font-bold">
              Guía al Campo
            </span>
            <span className="block text-white drop-shadow-2xl mt-2 font-bold">
              Ancestral Tour
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl lg:text-2xl mb-8 text-white max-w-3xl mx-auto leading-relaxed drop-shadow-2xl font-medium"
          >
            Somos un aliado estratégico que apoya los productores campesinos,
            agregando valor a su labor por medio del desarrollo del Agroturismo.
            Implementamos estrategías para llevar sus productos y servicios a
            nuevos mercados. "LOS MEJORES SOUVENIRS PROVIENEN DEL CAMPO"
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <Link
              to="/#pueblos"
              className="btn-primary text-lg px-8 py-4 inline-flex items-center justify-center space-x-2"
            >
              <span>Comienza tu aventura</span>
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.div>
            </Link>
            <button className="btn-outline text-lg px-8 py-4 inline-flex items-center justify-center space-x-2 border-white text-white hover:bg-white hover:text-neutral-dark">
              <Play size={20} />
              <span>Ver video</span>
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-3 gap-8 max-w-2xl mx-auto"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                className="text-center"
              >
                <div className="flex justify-center mb-2">
                  <stat.icon className="text-secondary-400" size={24} />
                </div>
                <div className="text-2xl md:text-3xl font-bold text-white">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-300">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 text-white hover:text-secondary-400 transition-colors"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center space-y-2"
        >
          <span className="text-sm">Descubre más</span>
          <ChevronDown size={24} />
        </motion.div>
      </motion.button>
    </section>
  );
};

export default Hero;

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Star, Clock } from "lucide-react";
import { pueblos } from "../../data/pueblos";

const PueblosSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section
      id="pueblos"
      ref={ref}
      className="section-padding bg-neutral-light"
    >
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={
              isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }
            }
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center space-x-2 bg-primary-50 text-primary-500 rounded-full px-4 py-2 mb-6"
          >
            <MapPin className="text-primary-500" size={16} />
            <span className="text-sm font-medium">Nuestros Pueblos</span>
          </motion.div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-dark mb-6">
            Descubre nuestros
            <span className="block text-gradient">pueblos ancestrales</span>
          </h2>

          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Cada pueblo tiene su propia magia, tradiciones únicas y experiencias
            que te conectarán con la esencia auténtica de Colombia.
          </p>
        </motion.div>

        {/* Pueblos Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {pueblos.map((pueblo, index) => (
            <motion.div
              key={pueblo.id}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="card overflow-hidden group"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="w-full h-full bg-gradient-to-br from-primary-500 to-secondary-400 flex items-center justify-center"
                >
                  <div className="text-white text-center">
                    <MapPin size={48} className="mx-auto mb-2" />
                    <h3 className="text-xl font-bold">{pueblo.name}</h3>
                  </div>
                </motion.div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-neutral-dark mb-2">
                  {pueblo.name}
                </h3>

                <p className="text-gray-600 mb-4 text-sm">
                  {pueblo.shortDescription}
                </p>

                {/* Experiences Preview */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-neutral-dark mb-2">
                    Experiencias destacadas:
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {pueblo.experiences
                      .slice(0, 2)
                      .map((experience, expIndex) => (
                        <span
                          key={expIndex}
                          className="text-xs bg-primary-50 text-primary-600 px-2 py-1 rounded-full"
                        >
                          {experience}
                        </span>
                      ))}
                    {pueblo.experiences.length > 2 && (
                      <span className="text-xs text-gray-500">
                        +{pueblo.experiences.length - 2} más
                      </span>
                    )}
                  </div>
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center space-x-1">
                    <Star className="text-secondary-400" size={14} />
                    <span>4.8</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="text-primary-400" size={14} />
                    <span>1-2 días</span>
                  </div>
                </div>

                {/* CTA Button */}
                <Link
                  to={`/pueblo/${pueblo.id}`}
                  className="w-full btn-primary text-center inline-flex items-center justify-center space-x-2 group"
                >
                  <span>Explorar {pueblo.name}</span>
                  <ArrowRight
                    size={16}
                    className="group-hover:translate-x-1 transition-transform duration-300"
                  />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary-500 to-secondary-400 rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              ¿Listo para tu aventura ancestral?
            </h3>
            <p className="text-white/90 text-lg mb-6">
              Descubre todos nuestros pueblos y crea tu itinerario perfecto
            </p>
            <Link
              to="/#experiencias"
              className="bg-white text-primary-500 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center space-x-2"
            >
              <span>Ver todas las experiencias</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PueblosSection;

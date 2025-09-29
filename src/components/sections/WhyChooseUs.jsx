import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Heart,
  Shield,
  Users,
  Award,
  Leaf,
  Clock,
  MapPin,
  Star,
} from "lucide-react";

const WhyChooseUs = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      icon: Heart,
      title: "Experiencias Auténticas",
      description:
        "Conectamos con la esencia real de cada pueblo, preservando tradiciones ancestrales.",
      color: "from-red-500 to-pink-500",
    },
    {
      icon: Shield,
      title: "Turismo Sostenible",
      description:
        "Promovemos el desarrollo local respetando el medio ambiente y la cultura.",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Users,
      title: "Comunidad Local",
      description:
        "Trabajamos directamente con familias y artesanos de cada pueblo.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Award,
      title: "Calidad Garantizada",
      description:
        "Experiencias cuidadas al detalle con guías locales certificados.",
      color: "from-yellow-500 to-orange-500",
    },
    {
      icon: Leaf,
      title: "Productos Orgánicos",
      description:
        "Degustación de productos frescos y artesanales de cada región.",
      color: "from-green-400 to-teal-500",
    },
    {
      icon: Clock,
      title: "Flexibilidad Total",
      description:
        "Adaptamos cada experiencia a tus intereses y tiempo disponible.",
      color: "from-purple-500 to-indigo-500",
    },
  ];

  const stats = [
    { number: "2,500+", label: "Visitantes Satisfechos" },
    { number: "6", label: "Pueblos Ancestrales" },
    { number: "50+", label: "Experiencias Únicas" },
    { number: "4.9", label: "Calificación Promedio" },
  ];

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
    <section id="why-choose-us" ref={ref} className="section-padding bg-white">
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
            <Star className="text-primary-500" size={16} />
            <span className="text-sm font-medium">¿Por qué elegirnos?</span>
          </motion.div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-dark mb-6">
            Descubre la diferencia de una
            <span className="block text-gradient">experiencia auténtica</span>
          </h2>

          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            No somos solo un tour más. Somos la puerta de entrada a la Colombia
            profunda, donde cada experiencia está diseñada para conectar tu
            corazón con nuestras raíces.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="card p-6 text-center group"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${feature.color} flex items-center justify-center text-white`}
              >
                <feature.icon size={28} />
              </motion.div>

              <h3 className="text-xl font-semibold text-neutral-dark mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-gradient-to-r from-primary-500 to-secondary-400 rounded-2xl p-8 md:p-12"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Números que hablan por sí solos
            </h3>
            <p className="text-white/90 text-lg">
              La confianza de miles de visitantes nos respalda
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={
                  isInView
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.8 }
                }
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-white/90 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

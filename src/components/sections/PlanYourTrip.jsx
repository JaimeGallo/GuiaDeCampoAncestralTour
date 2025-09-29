import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Calendar,
  Users,
  MapPin,
  Clock,
  CheckCircle,
  ArrowRight,
  Star,
  Heart,
} from "lucide-react";

const PlanYourTrip = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      title: "Elige tu destino",
      description: "Selecciona uno o más pueblos que te interesen",
      icon: MapPin,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Selecciona fechas",
      description: "Elige las fechas que mejor se adapten a tu agenda",
      icon: Calendar,
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Personaliza tu grupo",
      description: "Indica cuántas personas viajarán contigo",
      icon: Users,
      color: "from-purple-500 to-indigo-500",
    },
    {
      title: "Confirma tu reserva",
      description: "Revisa los detalles y confirma tu experiencia",
      icon: CheckCircle,
      color: "from-orange-500 to-red-500",
    },
  ];

  const popularCombinations = [
    {
      name: "Ruta de la Tradición",
      pueblos: ["La Unión", "San Rafael", "Marinilla"],
      duration: "3 días",
      price: 450000,
      rating: 4.9,
      description: "Descubre la tradición campesina y artesanal",
    },
    {
      name: "Ruta del Color",
      pueblos: ["Guatapé", "El Carmen de Viboral"],
      duration: "2 días",
      price: 320000,
      rating: 4.8,
      description: "Colores, cerámica y aventura",
    },
    {
      name: "Ruta Completa",
      pueblos: ["Todos los pueblos"],
      duration: "5 días",
      price: 750000,
      rating: 5.0,
      description: "La experiencia completa de todos nuestros pueblos",
    },
  ];

  const features = [
    {
      icon: Star,
      title: "Experiencias Únicas",
      description:
        "Cada tour está diseñado para ofrecerte experiencias auténticas e irrepetibles",
    },
    {
      icon: Heart,
      title: "Turismo Sostenible",
      description:
        "Apoyamos directamente a las comunidades locales y preservamos el medio ambiente",
    },
    {
      icon: Clock,
      title: "Flexibilidad Total",
      description: "Adaptamos cada experiencia a tus necesidades y horarios",
    },
  ];

  return (
    <section ref={ref} className="section-padding bg-neutral-light">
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
            <Calendar className="text-primary-500" size={16} />
            <span className="text-sm font-medium">Planifica tu viaje</span>
          </motion.div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-dark mb-6">
            Crea tu experiencia
            <span className="block text-gradient">personalizada</span>
          </h2>

          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Diseña tu aventura ancestral paso a paso. Desde la selección de
            pueblos hasta la confirmación de tu reserva, te acompañamos en cada
            momento.
          </p>
        </motion.div>

        {/* Steps */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-16"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                }
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                className={`relative ${
                  index < steps.length - 1
                    ? 'lg:after:content-[""] lg:after:absolute lg:after:top-8 lg:after:right-0 lg:after:w-full lg:after:h-0.5 lg:after:bg-gray-300 lg:after:transform lg:after:-translate-x-1/2'
                    : ""
                }`}
              >
                <div className="text-center">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${step.color} flex items-center justify-center text-white`}
                  >
                    <step.icon size={28} />
                  </motion.div>

                  <h3 className="text-lg font-semibold text-neutral-dark mb-2">
                    {step.title}
                  </h3>

                  <p className="text-gray-600 text-sm">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Popular Combinations */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-neutral-dark text-center mb-8">
            Combinaciones populares
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {popularCombinations.map((combination, index) => (
              <motion.div
                key={combination.name}
                initial={{ opacity: 0, y: 20 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                }
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                whileHover={{ y: -5 }}
                className="card p-6 relative overflow-hidden"
              >
                {/* Badge */}
                {index === 0 && (
                  <div className="absolute top-4 right-4 bg-primary-500 text-white text-xs px-2 py-1 rounded-full">
                    Más popular
                  </div>
                )}

                <div className="mb-4">
                  <h4 className="text-xl font-bold text-neutral-dark mb-2">
                    {combination.name}
                  </h4>

                  <p className="text-gray-600 text-sm mb-3">
                    {combination.description}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {combination.pueblos.map((pueblo, puebloIndex) => (
                      <span
                        key={puebloIndex}
                        className="text-xs bg-primary-50 text-primary-600 px-2 py-1 rounded-full"
                      >
                        {pueblo}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-1">
                    <Star className="text-yellow-400" size={16} />
                    <span className="text-sm font-medium">
                      {combination.rating}
                    </span>
                  </div>
                  <div className="text-sm text-gray-500">
                    <Clock size={14} className="inline mr-1" />
                    {combination.duration}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-primary-500">
                    ${combination.price.toLocaleString("es-CO")}
                  </div>
                  <button className="btn-primary text-sm px-4 py-2">
                    Seleccionar
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="bg-white rounded-2xl p-8 md:p-12"
        >
          <h3 className="text-2xl font-bold text-neutral-dark text-center mb-8">
            ¿Por qué elegir nuestros tours?
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                }
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="text-primary-500" size={28} />
                </div>

                <h4 className="text-lg font-semibold text-neutral-dark mb-2">
                  {feature.title}
                </h4>

                <p className="text-gray-600 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-center mt-12"
        >
          <div className="bg-gradient-to-r from-primary-500 to-secondary-400 rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              ¿Listo para comenzar tu aventura?
            </h3>
            <p className="text-white/90 text-lg mb-6">
              Crea tu itinerario personalizado y descubre la magia de nuestros
              pueblos ancestrales
            </p>
            <button className="bg-white text-primary-500 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center space-x-2">
              <span>Comenzar planificación</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PlanYourTrip;

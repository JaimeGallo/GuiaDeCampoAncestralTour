import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Star,
  Users,
  Clock,
} from "lucide-react";

const CTA = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const contactMethods = [
    {
      icon: Phone,
      title: "Llámanos",
      description: "+57 300 123 4567",
      action: "Llamar ahora",
    },
    {
      icon: Mail,
      title: "Escríbenos",
      description: "info@campoancestral.com",
      action: "Enviar email",
    },
    {
      icon: MapPin,
      title: "Visítanos",
      description: "Antioquia, Colombia",
      action: "Ver ubicación",
    },
  ];

  const stats = [
    { icon: Users, value: "2,500+", label: "Visitantes" },
    { icon: Star, value: "4.9", label: "Calificación" },
    { icon: Clock, value: "6", label: "Pueblos" },
  ];

  return (
    <section
      ref={ref}
      className="section-padding bg-gradient-to-br from-primary-500 to-secondary-400 text-white"
    >
      <div className="container-custom">
        {/* Main CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-shadow-lg">
            ¿Listo para tu aventura ancestral?
          </h2>

          <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8 leading-relaxed">
            Somos un aliado estratégico que apoya los productores campesinos,
            agregando valor a su labor por medio del desarrollo del Agroturismo.
            "LOS MEJORES SOUVENIRS PROVIENEN DEL CAMPO"
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              to="/#pueblos"
              className="bg-white text-primary-500 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center space-x-2"
            >
              <span>Explorar pueblos</span>
              <ArrowRight size={20} />
            </Link>

            <Link
              to="/contacto"
              className="border-2 border-white text-white hover:bg-white hover:text-primary-500 font-semibold py-4 px-8 rounded-lg transition-all duration-300 inline-flex items-center justify-center space-x-2"
            >
              <span>Contactar</span>
              <Phone size={20} />
            </Link>
          </div>
        </motion.div>

        {/* Contact Methods */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        >
          {contactMethods.map((method, index) => (
            <motion.div
              key={method.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <method.icon className="text-white" size={28} />
              </div>

              <h3 className="text-lg font-semibold mb-2">{method.title}</h3>

              <p className="text-white/80 mb-4">{method.description}</p>

              <button className="text-white/90 hover:text-white font-medium transition-colors">
                {method.action} →
              </button>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-white/10 backdrop-blur-sm rounded-2xl p-8"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-2">
              La confianza de miles de visitantes
            </h3>
            <p className="text-white/80">
              Únete a la comunidad que ha descubierto la magia de nuestros
              pueblos ancestrales
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={
                  isInView
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.8 }
                }
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                className="text-center"
              >
                <div className="flex justify-center mb-2">
                  <stat.icon className="text-secondary-400" size={32} />
                </div>
                <div className="text-3xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-white/80 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-12"
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-4">¡No esperes más!</h3>
            <p className="text-white/90 text-lg mb-6">
              Cada día es una oportunidad para descubrir algo nuevo. Comienza tu
              aventura ancestral hoy mismo.
            </p>
            <Link
              to="/#pueblos"
              className="bg-white text-primary-500 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center space-x-2"
            >
              <span>Comenzar ahora</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;

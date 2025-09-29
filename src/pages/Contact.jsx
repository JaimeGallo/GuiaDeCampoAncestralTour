import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

const Contact = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form data:", data);
    // Handle form submission
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Ubicación",
      details: ["Antioquia, Colombia", "Cerca de Medellín"],
    },
    {
      icon: Phone,
      title: "Teléfono",
      details: ["+57 300 123 4567", "+57 4 123 4567"],
    },
    {
      icon: Mail,
      title: "Email",
      details: ["info@campoancestral.com", "reservas@campoancestral.com"],
    },
    {
      icon: Clock,
      title: "Horarios",
      details: ["Lunes - Viernes: 8:00 - 18:00", "Sábados: 8:00 - 16:00"],
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-light pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-r from-primary-500 to-secondary-400 text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Contáctanos</h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              ¿Tienes preguntas sobre nuestros tours? ¿Quieres personalizar tu
              experiencia? Estamos aquí para ayudarte a planificar tu aventura
              ancestral perfecta.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="card p-8"
            >
              <h2 className="text-2xl font-bold text-neutral-dark mb-6">
                Envíanos un mensaje
              </h2>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-dark mb-2">
                      Nombre *
                    </label>
                    <input
                      {...register("name", {
                        required: "El nombre es requerido",
                      })}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Tu nombre completo"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-dark mb-2">
                      Email *
                    </label>
                    <input
                      {...register("email", {
                        required: "El email es requerido",
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: "Email inválido",
                        },
                      })}
                      type="email"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="tu@email.com"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-dark mb-2">
                    Teléfono
                  </label>
                  <input
                    {...register("phone")}
                    type="tel"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="+57 300 123 4567"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-dark mb-2">
                    Asunto *
                  </label>
                  <select
                    {...register("subject", {
                      required: "El asunto es requerido",
                    })}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="">Selecciona un asunto</option>
                    <option value="informacion">Información general</option>
                    <option value="reserva">Reserva de tour</option>
                    <option value="personalizado">Tour personalizado</option>
                    <option value="grupo">Tour grupal</option>
                    <option value="otro">Otro</option>
                  </select>
                  {errors.subject && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.subject.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-dark mb-2">
                    Mensaje *
                  </label>
                  <textarea
                    {...register("message", {
                      required: "El mensaje es requerido",
                    })}
                    rows={5}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Cuéntanos sobre tu interés en nuestros tours..."
                  />
                  {errors.message && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full btn-primary flex items-center justify-center space-x-2"
                >
                  <Send size={20} />
                  <span>Enviar mensaje</span>
                </button>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-2xl font-bold text-neutral-dark mb-6">
                  Información de contacto
                </h2>
                <p className="text-gray-600 mb-8">
                  Estamos disponibles para responder tus preguntas y ayudarte a
                  planificar la experiencia perfecta en nuestros pueblos
                  ancestrales.
                </p>
              </div>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="flex items-start space-x-4"
                  >
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <info.icon className="text-primary-500" size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-neutral-dark mb-1">
                        {info.title}
                      </h3>
                      {info.details.map((detail, detailIndex) => (
                        <p key={detailIndex} className="text-gray-600">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Map Placeholder */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="card p-6"
              >
                <h3 className="text-lg font-semibold text-neutral-dark mb-4">
                  Nuestra ubicación
                </h3>
                <div className="h-48 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-lg flex items-center justify-center">
                  <div className="text-center text-primary-500">
                    <MapPin size={48} className="mx-auto mb-2" />
                    <p className="text-sm">Mapa interactivo</p>
                    <p className="text-xs text-gray-500">Antioquia, Colombia</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

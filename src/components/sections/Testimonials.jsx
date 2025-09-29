import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "María González",
      location: "Bogotá, Colombia",
      rating: 5,
      text: "Una experiencia increíble que me conectó con las raíces de mi país. Los guías locales son excepcionales y cada pueblo tiene su propia magia. Definitivamente volveré.",
      image: "/src/assets/images/testimonials/maria-gonzalez.jpg",
      tour: "Tour La Unión",
    },
    {
      id: 2,
      name: "Carlos Mendoza",
      location: "Medellín, Colombia",
      rating: 5,
      text: "La experiencia en San Rafael fue única. Aprender sobre la apicultura y degustar miel artesanal fue fascinante. El pueblo es hermoso y la gente muy amable.",
      image: "/src/assets/images/testimonials/carlos-mendoza.jpg",
      tour: "Tour San Rafael",
    },
    {
      id: 3,
      name: "Ana Rodríguez",
      location: "Cali, Colombia",
      rating: 5,
      text: "Guatapé es simplemente espectacular. Los colores, la gente, las experiencias... todo perfecto. El tour en motochivas fue divertidísimo y el Peñol es impresionante.",
      image: "/src/assets/images/testimonials/ana-rodriguez.jpg",
      tour: "Tour Guatapé",
    },
    {
      id: 4,
      name: "Luis Herrera",
      location: "Barranquilla, Colombia",
      rating: 5,
      text: "El Carmen de Viboral me sorprendió con su cerámica. Ver a los artesanos trabajar es mágico. Las orquídeas son hermosas y el queso de cabra delicioso.",
      image: "/src/assets/images/testimonials/luis-herrera.jpg",
      tour: "Tour El Carmen de Viboral",
    },
    {
      id: 5,
      name: "Sofia Martínez",
      location: "Bucaramanga, Colombia",
      rating: 5,
      text: "Marinilla me enseñó el verdadero sabor del pan tradicional. La técnica de masa madera es fascinante. Un pueblo lleno de tradición y sabores únicos.",
      image: "/src/assets/images/testimonials/sofia-martinez.jpg",
      tour: "Tour Marinilla",
    },
    {
      id: 6,
      name: "Roberto Silva",
      location: "Pereira, Colombia",
      rating: 5,
      text: "Guarne me conectó con la vida campesina auténtica. Las arepas de choclo son deliciosas y aprender sobre los cultivos tradicionales fue muy educativo.",
      image: "/src/assets/images/testimonials/roberto-silva.jpg",
      tour: "Tour Guarne",
    },
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={20}
        className={
          i < rating ? "text-yellow-400 fill-current" : "text-gray-300"
        }
      />
    ));
  };

  return (
    <section ref={ref} className="section-padding bg-white">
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
            <span className="text-sm font-medium">Testimonios</span>
          </motion.div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-dark mb-6">
            Lo que dicen nuestros
            <span className="block text-gradient">visitantes</span>
          </h2>

          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Miles de personas han vivido experiencias únicas en nuestros
            pueblos. Descubre por qué nos eligen para sus aventuras ancestrales.
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative"
        >
          <div className="bg-gradient-to-r from-primary-500 to-secondary-400 rounded-2xl p-8 md:p-12 text-white">
            <div className="relative">
              {/* Quote Icon */}
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <Quote className="text-white" size={24} />
              </div>

              {/* Testimonial Content */}
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <div className="mb-6">
                  <div className="flex justify-center mb-4">
                    {renderStars(testimonials[currentIndex].rating)}
                  </div>

                  <blockquote className="text-lg md:text-xl leading-relaxed mb-6 max-w-4xl mx-auto">
                    "{testimonials[currentIndex].text}"
                  </blockquote>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-6">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-8 h-8 bg-white/80 rounded-full flex items-center justify-center mb-1 mx-auto">
                        <span className="text-sm font-bold text-primary-500">
                          {testimonials[currentIndex].name.charAt(0)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="text-center md:text-left">
                    <h4 className="text-lg font-semibold">
                      {testimonials[currentIndex].name}
                    </h4>
                    <p className="text-white/80 text-sm">
                      {testimonials[currentIndex].location}
                    </p>
                    <p className="text-white/60 text-xs">
                      {testimonials[currentIndex].tour}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Navigation */}
              <div className="flex items-center justify-center space-x-4 mt-8">
                <button
                  onClick={prevTestimonial}
                  className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
                >
                  <ChevronLeft size={20} />
                </button>

                <div className="flex space-x-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      className={`w-3 h-3 rounded-full transition-colors ${
                        index === currentIndex ? "bg-white" : "bg-white/50"
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={nextTestimonial}
                  className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16"
        >
          {[
            { number: "2,500+", label: "Visitantes Satisfechos" },
            { number: "4.9", label: "Calificación Promedio" },
            { number: "98%", label: "Recomendación" },
            { number: "50+", label: "Experiencias Únicas" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={
                isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }
              }
              transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-bold text-primary-500 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;

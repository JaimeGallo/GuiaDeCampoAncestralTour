import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Calendar, User, ArrowRight, BookOpen } from "lucide-react";

const BlogSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const blogPosts = [
    {
      id: 1,
      title: "La magia de los cultivos ancestrales en La Unión",
      excerpt:
        "Descubre cómo los campesinos mantienen viva la tradición de cultivos que han alimentado generaciones.",
      image: "/src/assets/images/blog/cultivos-ancestrales.jpg",
      category: "Experiencias",
      author: "María González",
      date: "2024-01-15",
      readTime: "5 min",
    },
    {
      id: 2,
      title: "El arte de la cerámica en El Carmen de Viboral",
      excerpt:
        "Un recorrido por los talleres donde maestros artesanos crean piezas únicas que cuentan historias.",
      image: "/src/assets/images/blog/ceramica-viboral.jpg",
      category: "Cultura",
      author: "Carlos Mendoza",
      date: "2024-01-12",
      readTime: "7 min",
    },
    {
      id: 3,
      title: "Sabores auténticos: La gastronomía de San Rafael",
      excerpt:
        "Desde la miel artesanal hasta la panela tradicional, descubre los sabores únicos de San Rafael.",
      image: "/src/assets/images/blog/gastronomia-san-rafael.jpg",
      category: "Gastronomía",
      author: "Ana Rodríguez",
      date: "2024-01-10",
      readTime: "6 min",
    },
  ];

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("es-CO", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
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
            <BookOpen className="text-primary-500" size={16} />
            <span className="text-sm font-medium">Blog & Noticias</span>
          </motion.div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-dark mb-6">
            Historias y tradiciones
            <span className="block text-gradient">de nuestros pueblos</span>
          </h2>

          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Descubre las historias, tradiciones y secretos que hacen únicos a
            nuestros pueblos ancestrales. Cada artículo es una ventana a la
            Colombia auténtica.
          </p>
        </motion.div>

        {/* Blog Posts */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
        >
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              whileHover={{ y: -5 }}
              className="card overflow-hidden group cursor-pointer"
            >
              {/* Image */}
              <div className="relative h-48 bg-gradient-to-br from-primary-100 to-secondary-100 overflow-hidden">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-primary-500">
                    <div className="w-12 h-12 bg-white/80 rounded-full flex items-center justify-center mb-2 mx-auto">
                      <span className="text-lg font-bold">{index + 1}</span>
                    </div>
                    <span className="text-sm">Imagen del artículo</span>
                  </div>
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-primary-500 text-white text-xs px-2 py-1 rounded-full">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-neutral-dark mb-3 group-hover:text-primary-500 transition-colors line-clamp-2">
                  {post.title}
                </h3>

                <p className="text-gray-600 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Meta Info */}
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <User size={14} />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar size={14} />
                      <span>{formatDate(post.date)}</span>
                    </div>
                  </div>
                  <span>{post.readTime}</span>
                </div>

                {/* Read More */}
                <div className="flex items-center text-primary-500 font-medium group-hover:text-primary-600 transition-colors">
                  <span>Leer más</span>
                  <ArrowRight
                    size={16}
                    className="ml-2 group-hover:translate-x-1 transition-transform duration-300"
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center"
        >
          <Link
            to="/blog"
            className="btn-outline inline-flex items-center space-x-2"
          >
            <span>Ver todos los artículos</span>
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default BlogSection;

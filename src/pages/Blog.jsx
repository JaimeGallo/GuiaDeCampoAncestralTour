import { motion } from "framer-motion";
import { Calendar, User, ArrowRight, Search, Filter } from "lucide-react";
import { useState } from "react";

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: "Todos" },
    { id: "experiencias", name: "Experiencias" },
    { id: "gastronomia", name: "Gastronomía" },
    { id: "cultura", name: "Cultura" },
    { id: "naturaleza", name: "Naturaleza" },
  ];

  const blogPosts = [
    {
      id: 1,
      title: "La magia de los cultivos ancestrales en La Unión",
      excerpt:
        "Descubre cómo los campesinos de La Unión mantienen viva la tradición de cultivos ancestrales que han alimentado a generaciones.",
      image: "/src/assets/images/blog/cultivos-ancestrales.jpg",
      category: "experiencias",
      author: "María González",
      date: "2024-01-15",
      readTime: "5 min",
    },
    {
      id: 2,
      title: "El arte de la cerámica en El Carmen de Viboral",
      excerpt:
        "Un recorrido por los talleres de cerámica donde maestros artesanos crean piezas únicas que cuentan historias de tradición.",
      image: "/src/assets/images/blog/ceramica-viboral.jpg",
      category: "cultura",
      author: "Carlos Mendoza",
      date: "2024-01-12",
      readTime: "7 min",
    },
    {
      id: 3,
      title: "Sabores auténticos: La gastronomía de San Rafael",
      excerpt:
        "Desde la miel artesanal hasta la panela tradicional, descubre los sabores únicos que definen la cocina de San Rafael.",
      image: "/src/assets/images/blog/gastronomia-san-rafael.jpg",
      category: "gastronomia",
      author: "Ana Rodríguez",
      date: "2024-01-10",
      readTime: "6 min",
    },
    {
      id: 4,
      title: "Colores y tradición: Los zócalos de Guatapé",
      excerpt:
        "Explora la historia detrás de los coloridos zócalos que hacen de Guatapé uno de los pueblos más fotogénicos de Colombia.",
      image: "/src/assets/images/blog/zocalos-guatape.jpg",
      category: "cultura",
      author: "Luis Herrera",
      date: "2024-01-08",
      readTime: "4 min",
    },
    {
      id: 5,
      title: "Naturaleza y aventura en el Peñol de Guatapé",
      excerpt:
        "Una guía completa para disfrutar de las mejores vistas y experiencias naturales en el majestuoso Peñol de Guatapé.",
      image: "/src/assets/images/blog/penol-guatape.jpg",
      category: "naturaleza",
      author: "Sofia Martínez",
      date: "2024-01-05",
      readTime: "8 min",
    },
    {
      id: 6,
      title: "El secreto del pan masa madera en Marinilla",
      excerpt:
        "Conoce la técnica ancestral que se mantiene viva en Marinilla para crear el pan más tradicional de la región.",
      image: "/src/assets/images/blog/pan-masa-madera.jpg",
      category: "gastronomia",
      author: "Roberto Silva",
      date: "2024-01-03",
      readTime: "5 min",
    },
  ];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("es-CO", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Blog & Noticias
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Descubre historias, tradiciones y secretos de nuestros pueblos
              ancestrales. Cada artículo es una ventana a la Colombia auténtica.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row gap-4 mb-8"
          >
            {/* Search */}
            <div className="flex-1 relative">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Buscar artículos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-2">
              <Filter size={20} className="text-gray-500" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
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
                      {categories.find((cat) => cat.id === post.category)?.name}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h2 className="text-xl font-bold text-neutral-dark mb-3 group-hover:text-primary-500 transition-colors line-clamp-2">
                    {post.title}
                  </h2>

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
          </div>

          {/* No Results */}
          {filteredPosts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <div className="text-gray-500 mb-4">
                <Search size={48} className="mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">
                  No se encontraron artículos
                </h3>
                <p>
                  Intenta con otros términos de búsqueda o cambia la categoría.
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Blog;

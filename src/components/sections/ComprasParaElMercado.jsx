import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ShoppingBag, Package } from "lucide-react";

const ComprasParaElMercado = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const productos = [
    "Papa en La Unión",
    "Panela en San Rafael",
    "Cacao en San Rafael",
    "Miel en San Rafael",
    "Café en Granada",
    "Café en El Carmen de Viboral",
    "Aguacate en El Carmen de Viboral",
    "Pan de masa madre en Marinilla",
    "Tapetusa en Guarne",
    "Frijol en Guarne",
    "Arepa de choclo en Guarne",
    "Semillas olvidadas en Guarne",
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
    <section
      id="compras-para-el-mercado"
      ref={ref}
      className="section-padding bg-gradient-to-br from-green-50 to-primary-50"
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
            className="inline-flex items-center space-x-2 bg-primary-100 text-primary-600 rounded-full px-4 py-2 mb-6"
          >
            <ShoppingBag className="text-primary-600" size={16} />
            <span className="text-sm font-medium">Compras para el mercado</span>
          </motion.div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-dark mb-6">
            Los mejores souvenirs provienen
            <span className="block text-gradient">del campo</span>
          </h2>

          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Descubre productos únicos y auténticos de nuestros pueblos. Cada
            compra apoya directamente a los productores campesinos y preserva
            las tradiciones ancestrales.
          </p>
        </motion.div>

        {/* Productos Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          {productos.map((producto, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -2, scale: 1.01 }}
              className="card p-4 group text-center"
            >
              <div className="flex items-center justify-center space-x-2">
                <Package className="text-primary-500" size={16} />
                <span className="text-lg font-semibold text-neutral-dark">
                  {producto}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ComprasParaElMercado;

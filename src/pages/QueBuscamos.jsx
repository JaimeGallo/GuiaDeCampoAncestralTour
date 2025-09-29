import { motion } from "framer-motion";

const QueBuscamos = () => {
  const objetivos = [
    "Viaja",
    "Conoce tus proveedores",
    "Valora sus prácticas, procesos y productos",
    "Deleitate con los paisajes y sorprendete con sus historias, cultura y tradiciones",
    "Compra fresco",
    "Apoya el campo",
    "Disfruta haciendo la lista de mercado",
  ];

  return (
    <div className="min-h-screen bg-neutral-light pt-20">
      <div className="container-custom py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-primary-700 mb-6">
              Que Buscamos
            </h1>
            <div className="w-24 h-1 bg-accent-400 mx-auto rounded-full"></div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-16"
          >
            <p className="text-neutral-600 text-xl leading-relaxed max-w-2xl mx-auto">
              Ser una alternativa sostenible de comprar el mercado
            </p>
          </motion.div>

          {/* Misión */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-2xl p-8 mb-8"
          >
            <div className="text-center">
              <h2 className="text-3xl font-bold text-primary-700 mb-6">
                Misión
              </h2>
              <div className="w-20 h-20 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-3xl">🎯</span>
              </div>
              <p className="text-neutral-700 text-lg leading-relaxed max-w-4xl mx-auto">
                Desarrollar capacidades en los campesinos, para que sus
                productos lleguen a nuevos mercados y ofrezcan servicios por
                medio del agroturismo, mejorando la calidad de vida para
                anfitriones y visitantes.
              </p>
            </div>
          </motion.div>

          {/* Visión */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-gradient-to-br from-accent-50 to-primary-50 rounded-2xl p-8 mb-8"
          >
            <div className="text-center">
              <h2 className="text-3xl font-bold text-primary-700 mb-6">
                Visión
              </h2>
              <div className="w-20 h-20 bg-accent-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-3xl">🔮</span>
              </div>
              <p className="text-neutral-700 text-lg leading-relaxed max-w-4xl mx-auto">
                Ser una estrategia efectiva que motive la permanencia de los
                jóvenes en el campo por medio del Agroturismo, generando
                impactos positivos en el territorio desde los componentes
                Económico, Ambiental, Social y Cultural.
              </p>
            </div>
          </motion.div>

          {/* Objetivos */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="bg-white rounded-2xl p-8 shadow-lg"
          >
            <h2 className="text-2xl font-bold text-primary-700 mb-8 text-center">
              Nuestros Objetivos
            </h2>
            <div className="space-y-4">
              {objetivos.map((objetivo, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 1.0 + index * 0.1 }}
                  className="flex items-start space-x-4"
                >
                  <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm font-bold">
                      {index + 1}
                    </span>
                  </div>
                  <p className="text-neutral-600 text-lg leading-relaxed">
                    {objetivo}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default QueBuscamos;

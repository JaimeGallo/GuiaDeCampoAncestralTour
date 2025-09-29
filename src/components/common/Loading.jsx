import { motion } from "framer-motion";

const Loading = ({ message = "Cargando..." }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-light">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-4 border-primary-200 border-t-primary-500 rounded-full mx-auto mb-4"
        />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-neutral-dark font-medium"
        >
          {message}
        </motion.p>
      </motion.div>
    </div>
  );
};

export default Loading;

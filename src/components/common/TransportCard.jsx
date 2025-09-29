import { motion } from "framer-motion";
import { Clock, MapPin, Users, ArrowRight } from "lucide-react";

const TransportCard = ({ transport }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      className="card p-6"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
            <MapPin className="text-primary-500" size={24} />
          </div>

          <div>
            <h3 className="text-lg font-semibold text-neutral-dark mb-1">
              {transport.type}
            </h3>
            <p className="text-gray-600 text-sm mb-2">
              {transport.description}
            </p>

            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center space-x-1">
                <Clock size={16} />
                <span>{transport.duration}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users size={16} />
                <span>Hasta 4 personas</span>
              </div>
            </div>
          </div>
        </div>

        <div className="text-right">
          <div className="text-2xl font-bold text-primary-500 mb-2">
            {formatPrice(transport.price)}
          </div>
          <button className="btn-outline flex items-center space-x-2">
            <span>Seleccionar</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default TransportCard;

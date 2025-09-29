import { motion } from "framer-motion";
import { Star, MapPin, Users, Wifi, Car } from "lucide-react";

const AccommodationCard = ({ accommodation }) => {
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={16}
        className={
          i < Math.floor(rating)
            ? "text-yellow-400 fill-current"
            : "text-gray-300"
        }
      />
    ));
  };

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
      <div className="flex flex-col md:flex-row gap-4">
        {/* Image */}
        <div className="md:w-48 h-32 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-lg flex items-center justify-center">
          <div className="text-center text-primary-500">
            <Users size={32} className="mx-auto mb-1" />
            <span className="text-sm font-medium">{accommodation.type}</span>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-xl font-semibold text-neutral-dark">
              {accommodation.name}
            </h3>
            <div className="flex items-center space-x-1">
              {renderStars(accommodation.rating)}
              <span className="text-sm text-gray-500 ml-1">
                {accommodation.rating}
              </span>
            </div>
          </div>

          <p className="text-gray-600 mb-3">
            {accommodation.type} • Ubicación céntrica
          </p>

          {/* Features */}
          <div className="flex flex-wrap gap-4 mb-4">
            <div className="flex items-center space-x-1 text-sm text-gray-600">
              <Wifi size={16} />
              <span>WiFi gratis</span>
            </div>
            <div className="flex items-center space-x-1 text-sm text-gray-600">
              <Car size={16} />
              <span>Estacionamiento</span>
            </div>
            <div className="flex items-center space-x-1 text-sm text-gray-600">
              <Users size={16} />
              <span>Hasta 4 personas</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-primary-500">
              {formatPrice(accommodation.price)}
              <span className="text-sm font-normal text-gray-500">/noche</span>
            </div>
            <button className="btn-primary">Reservar</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AccommodationCard;

"use client";

import { Bed, Users, Bath, Wifi } from "lucide-react";
import { motion } from "framer-motion";

interface RoomCardProps {
  title: string;
  price: number;
  image: string;
  description: string;
  features: string[];
  onBook?: (title: string, price: number) => void;
}

const RoomCard = ({
  title,
  price,
  image,
  description,
  features,
  onBook,
}: RoomCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -8 }}
      className="group relative"
    >
      <div className="absolute -inset-1 bg-gradient-to-r from-wine-700/10 to-gold-400/10 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-wine-200/50 shadow-lg hover:shadow-2xl hover:shadow-wine-700/10 transition-all duration-500">
        <div className="relative h-64 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 via-transparent to-transparent" />
          <div className="absolute top-4 right-4 bg-wine-700/90 backdrop-blur-sm text-white px-4 py-2 rounded-full font-bold text-sm border border-wine-600/50">
            ₦{price.toLocaleString()}/night
          </div>
        </div>
        <div className="p-6">
          <h3
            className="text-2xl font-bold mb-2 text-dark-900"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {title}
          </h3>
          <p className="text-gray-500 mb-4 text-sm leading-relaxed">
            {description}
          </p>
          <div className="flex flex-wrap gap-3 mb-5">
            {features.map((feature, index) => (
              <span
                key={index}
                className="flex items-center space-x-1 text-xs text-gray-500 bg-gray-50 px-3 py-1.5 rounded-full"
              >
                {index === 0 && <Bed className="h-3.5 w-3.5 text-wine-600" />}
                {index === 1 && <Users className="h-3.5 w-3.5 text-wine-600" />}
                {index === 2 && <Bath className="h-3.5 w-3.5 text-wine-600" />}
                {index === 3 && <Wifi className="h-3.5 w-3.5 text-wine-600" />}
                <span>{feature}</span>
              </span>
            ))}
          </div>
          <button
            onClick={() => onBook?.(title, price)}
            className="w-full bg-gradient-to-r from-wine-700 to-wine-800 text-white py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-wine-700/20 transition-all duration-300 hover:from-wine-800 hover:to-wine-900"
          >
            Book Now
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default RoomCard;

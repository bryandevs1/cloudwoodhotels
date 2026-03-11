"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  index: number;
}

const ServiceCard = ({ icon, title, description, index }: ServiceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="group relative"
    >
      {/* Card background glow on hover */}
      <div className="absolute -inset-1 bg-gradient-to-r from-wine-700/20 to-gold-400/10 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-gray-100 hover:border-wine-200/50 transition-all duration-500 hover:shadow-2xl hover:shadow-wine-700/10">
        {/* Icon container */}
        <div className="relative mb-6">
          <div className="w-14 h-14 bg-gradient-to-br from-wine-50 to-wine-100 rounded-2xl flex items-center justify-center text-wine-700 group-hover:from-wine-700 group-hover:to-wine-800 group-hover:text-white transition-all duration-500 group-hover:shadow-lg group-hover:shadow-wine-700/20 group-hover:scale-110">
            {icon}
          </div>
          {/* Decorative dot */}
          <motion.div
            className="absolute -top-1 -right-1 w-3 h-3 bg-gold-400/40 rounded-full opacity-0 group-hover:opacity-100"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>

        <h3
          className="text-xl font-bold mb-3 text-dark-900 group-hover:text-wine-700 transition-colors duration-300"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {title}
        </h3>
        <p className="text-gray-500 leading-relaxed text-sm">{description}</p>

        {/* Bottom accent line */}
        <div className="mt-6 h-0.5 w-0 group-hover:w-12 bg-gradient-to-r from-wine-700 to-gold-400 rounded-full transition-all duration-500" />
      </div>
    </motion.div>
  );
};

export default ServiceCard;

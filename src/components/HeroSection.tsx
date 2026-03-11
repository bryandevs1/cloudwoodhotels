"use client";

import { ArrowRight, Star, MapPin, Award } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";

const HeroSection = () => {
  return (
    <div className="relative min-h-screen flex items-center overflow-hidden bg-dark-900">
      {/* Background gradient layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark-950 via-dark-900 to-dark-800" />
      <div className="absolute inset-0 bg-gradient-to-t from-wine-950/40 via-transparent to-transparent" />

      {/* Animated grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(155,34,63,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(155,34,63,0.3) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating decorative SVG shapes */}
      <motion.div
        className="absolute top-20 right-[10%] w-72 h-72 rounded-full bg-wine-700/10 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 left-[5%] w-96 h-96 rounded-full bg-wine-800/10 blur-3xl"
        animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />

      {/* Floating SVG shapes */}
      <motion.svg
        className="absolute top-32 right-[15%] w-16 h-16 text-wine-500/20"
        viewBox="0 0 24 24"
        fill="currentColor"
        animate={{ y: [0, -20, 0], rotate: [0, 180, 360] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </motion.svg>

      <motion.svg
        className="absolute bottom-40 right-[25%] w-10 h-10 text-gold-400/15"
        viewBox="0 0 24 24"
        fill="currentColor"
        animate={{ y: [0, -15, 0], rotate: [0, -90, 0] }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      >
        <rect x="3" y="3" width="18" height="18" rx="3" />
      </motion.svg>

      <motion.div
        className="absolute top-1/3 left-[8%] w-4 h-4 border-2 border-wine-500/20 rotate-45"
        animate={{ y: [0, -25, 0], opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute top-[60%] right-[8%] w-3 h-3 rounded-full bg-gold-300/20"
        animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 3,
        }}
      />

      {/* Decorative line */}
      <motion.div
        className="absolute top-0 left-1/2 w-px h-32 bg-gradient-to-b from-transparent via-wine-500/30 to-transparent"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.5, delay: 0.5 }}
      />

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left column - Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex items-center gap-2 mb-6"
            >
              <div className="h-px w-8 bg-wine-500" />
              <span className="text-wine-400 text-sm font-medium tracking-[0.2em] uppercase">
                Premium Hospitality
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="text-5xl md:text-7xl font-bold text-white mb-6 leading-[1.1]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Experience{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-wine-400 via-wine-500 to-gold-400">
                  Luxury
                </span>
                <motion.span
                  className="absolute -bottom-2 left-0 w-full h-3 bg-wine-700/20 rounded-full -z-0"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.6, delay: 1 }}
                />
              </span>
              <br />& Comfort
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-lg md:text-xl text-gray-400 mb-10 max-w-lg leading-relaxed"
            >
              Professional hospitality management delivering exceptional guest
              experiences across Africa and beyond.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                href="/rooms"
                className="group relative px-8 py-4 bg-gradient-to-r from-wine-700 to-wine-800 text-white rounded-full font-semibold hover:shadow-2xl hover:shadow-wine-700/30 transition-all duration-300 hover:scale-105 flex items-center gap-2 overflow-hidden"
              >
                <span className="relative z-10">Explore Rooms</span>
                <ArrowRight className="relative z-10 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-wine-800 to-wine-900 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
              <Link
                href="/contact"
                className="group px-8 py-4 border border-white/20 text-white rounded-full font-semibold hover:bg-white/10 hover:border-white/40 transition-all duration-300 backdrop-blur-sm"
              >
                Get in Touch
              </Link>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="mt-14 flex items-center gap-8 flex-wrap"
            >
              <div className="flex items-center gap-2">
                <div className="flex -space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-gold-400 text-gold-400"
                    />
                  ))}
                </div>
                <span className="text-gray-400 text-sm">5.0 Rating</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <MapPin className="h-4 w-4 text-wine-500" />
                <span>Lagos · Dubai</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <Award className="h-4 w-4 text-wine-500" />
                <span>Award Winning</span>
              </div>
            </motion.div>
          </div>

          {/* Right column - Feature cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="hidden lg:block relative"
          >
            {/* Main card with image-like gradient */}
            <div className="relative">
              {/* Background glow */}
              <div className="absolute -inset-4 bg-gradient-to-r from-wine-700/20 to-gold-400/10 rounded-3xl blur-2xl" />

              {/* Primary card */}
              <motion.div
                className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-dark-700 to-dark-800 border border-white/10 p-1"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="rounded-[20px] overflow-hidden">
                  <div className="aspect-[4/5] bg-gradient-to-br from-wine-900/80 via-dark-800 to-dark-900 p-8 flex flex-col justify-between relative">
                    {/* Decorative pattern inside the card */}
                    <div
                      className="absolute inset-0 opacity-5"
                      style={{
                        backgroundImage: `radial-gradient(circle at 30% 50%, rgba(155,34,63,0.4) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(212,165,116,0.3) 0%, transparent 50%)`,
                      }}
                    />

                    <div className="relative z-10">
                      <motion.div
                        animate={{ rotate: [0, 5, 0] }}
                        transition={{ duration: 6, repeat: Infinity }}
                        className="w-16 h-16 rounded-2xl bg-wine-700/30 backdrop-blur-sm border border-wine-600/30 flex items-center justify-center mb-6"
                      >
                        <svg
                          className="w-8 h-8 text-wine-400"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        >
                          <path d="M3 21h18M3 7v14m18-14v14M6 7h12M6 7V4a1 1 0 011-1h10a1 1 0 011 1v3M9 21v-4a1 1 0 011-1h4a1 1 0 011 1v4" />
                        </svg>
                      </motion.div>
                      <h3
                        className="text-white text-2xl font-bold mb-2"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        World-Class Properties
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        Curated portfolio of premium hotels and resorts across
                        prime locations
                      </p>
                    </div>
                    <Image
                      src="/pic5.jpg"
                      alt="Luxury hotel room"
                      width={600}
                      height={400}
                      className="rounded-xl py-5 object-cover"
                    />
                    <div className="relative z-10 space-y-4">
                      {/* Mini stat cards inside */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/5">
                          <div className="text-2xl font-bold text-white">
                            50+
                          </div>
                          <div className="text-xs text-gray-400">
                            Properties
                          </div>
                        </div>
                        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/5">
                          <div className="text-2xl font-bold text-white">
                            1K+
                          </div>
                          <div className="text-xs text-gray-400">
                            Happy Guests
                          </div>
                        </div>
                      </div>

                      <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/5 flex items-center justify-between">
                        <div>
                          <div className="text-sm font-medium text-white">
                            Available Now
                          </div>
                          <div className="text-xs text-gray-400">
                            Rooms from ₦22,000/night
                          </div>
                        </div>
                        <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating accent card - top right */}
              <motion.div
                className="absolute -top-6 -right-6 bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/10 shadow-2xl"
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-wine-700/30 rounded-xl flex items-center justify-center">
                    <Star className="h-5 w-5 text-gold-400 fill-gold-400" />
                  </div>
                  <div>
                    <div className="text-white text-sm font-semibold">
                      Top Rated
                    </div>
                    <div className="text-gray-400 text-xs">5-Star Service</div>
                  </div>
                </div>
              </motion.div>

              {/* Floating accent card - bottom left */}
              <motion.div
                className="absolute -bottom-4 -left-4 bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/10 shadow-2xl"
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-wine-700 to-wine-800 rounded-xl flex items-center justify-center">
                    <span className="text-white text-lg font-bold">24</span>
                  </div>
                  <div>
                    <div className="text-white text-sm font-semibold">
                      Always Open
                    </div>
                    <div className="text-gray-400 text-xs">24/7 Support</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cream-50 to-transparent" />
    </div>
  );
};

export default HeroSection;

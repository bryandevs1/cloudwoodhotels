"use client";

import { useState, useRef } from "react";
import HeroSection from "@/components/HeroSection";
import ServiceCard from "@/components/ServiceCard";
import BlobBackground from "@/components/BlobBackground";
import BookingModal from "@/components/BookingModal";
import {
  Hotel,
  Building2,
  Home,
  Calendar,
  TreePine,
  Users,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";

function AnimatedCounter({
  target,
  suffix = "",
}: {
  target: string;
  suffix?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, type: "spring" }}
    >
      {target}
      {suffix}
    </motion.span>
  );
}

export default function HomePage() {
  const [bookingOpen, setBookingOpen] = useState(false);

  const services = [
    {
      icon: <Hotel className="h-7 w-7" />,
      title: "Hotels Management",
      description:
        "End-to-end hotel operations, including front office, housekeeping, food & beverage coordination, staff management, and quality assurance.",
    },
    {
      icon: <Building2 className="h-7 w-7" />,
      title: "Resorts Management",
      description:
        "Leisure-focused resort management tailored to relaxation, tourism, and premium guest satisfaction.",
    },
    {
      icon: <Home className="h-7 w-7" />,
      title: "Serviced Apartments",
      description:
        "Professional management of short- and long-stay apartments with hotel-grade service standards.",
    },
    {
      icon: <Calendar className="h-7 w-7" />,
      title: "Event Halls Management",
      description:
        "Operational support, facility management, booking coordination, and guest services for event and conference halls.",
    },
    {
      icon: <TreePine className="h-7 w-7" />,
      title: "Parks & Recreational",
      description:
        "Management of parks and leisure spaces, focusing on safety, cleanliness, customer experience, and sustainable operations.",
    },
    {
      icon: <Users className="h-7 w-7" />,
      title: "Hospitality Support",
      description:
        "Consulting, staff training, operational audits, SOP development, and brand positioning.",
    },
  ];

  const stats = [
    { value: "50+", label: "Properties Managed" },
    { value: "1,000+", label: "Happy Guests" },
    { value: "10+", label: "Years Experience" },
    { value: "24/7", label: "Dedicated Support" },
  ];

  return (
    <div className="relative bg-cream-50">
      {/* Hero Section */}
      <HeroSection />

      {/* Services Section */}
      <section className="relative py-28 overflow-hidden">
        <BlobBackground />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section header */}
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center justify-center gap-2 mb-4"
            >
              <div className="h-px w-8 bg-wine-700" />
              <span className="text-wine-700 text-sm font-medium tracking-[0.2em] uppercase">
                What We Do
              </span>
              <div className="h-px w-8 bg-wine-700" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-dark-900 mb-5"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Our <span className="text-gradient">Services</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed"
            >
              Comprehensive hospitality management solutions tailored to elevate
              every guest experience
            </motion.p>
          </div>

          {/* Services grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-24 overflow-hidden">
        {/* Dark background with gradient */}
        <div className="absolute inset-0 bg-dark-900" />
        <div className="absolute inset-0 bg-gradient-to-r from-wine-950/40 to-transparent" />

        {/* Decorative elements */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(155,34,63,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(155,34,63,0.5) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />

        <motion.svg
          className="absolute top-10 right-10 w-32 h-32 text-wine-500/10"
          viewBox="0 0 200 200"
          xmlns="http://www.w3.org/2000/svg"
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          <path
            fill="currentColor"
            d="M44.5,-73.5C58.1,-65.8,70.2,-54.2,77.1,-40.1C84,-26,85.7,-9.4,82.1,5.9C78.5,21.2,69.6,35.2,58.3,46.3C47,57.4,33.3,65.6,18.1,71.7C2.9,77.8,-13.8,81.8,-29.4,78.1C-45,74.4,-59.5,63,-70.2,48.5C-80.9,34,-87.9,16.4,-87.1,-0.9C-86.3,-18.2,-77.9,-35.2,-66.1,-48.5C-54.3,-61.8,-39.1,-71.4,-23.4,-76.9C-7.8,-82.4,8.3,-83.8,24.2,-79.8C40.1,-75.8,55.9,-66.4,44.5,-73.5Z"
            transform="translate(100 100)"
          />
        </motion.svg>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="relative inline-block mb-4">
                  <div
                    className="text-5xl md:text-6xl font-bold text-white"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    <AnimatedCounter target={stat.value} />
                  </div>
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-wine-600 rounded-full group-hover:w-16 transition-all duration-500" />
                </div>
                <div className="text-gray-400 text-sm tracking-wide">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="relative py-28 overflow-hidden bg-cream-50">
        <BlobBackground />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left - Content */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-2 mb-4"
              >
                <div className="h-px w-8 bg-wine-700" />
                <span className="text-wine-700 text-sm font-medium tracking-[0.2em] uppercase">
                  Why Cloudwood
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl font-bold text-dark-900 mb-6 leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Elevating Hospitality{" "}
                <span className="text-gradient">Standards</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-gray-500 mb-10 text-lg leading-relaxed"
              >
                We combine deep hospitality expertise with innovative management
                solutions to deliver exceptional results for property owners and
                unforgettable experiences for guests.
              </motion.p>

              <div className="space-y-5">
                {[
                  "Experienced hospitality professionals",
                  "Customized management solutions",
                  "Strong operational controls and reporting",
                  "Focus on quality, safety, and guest satisfaction",
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-wine-50 flex items-center justify-center group-hover:bg-wine-700 transition-colors duration-300">
                      <CheckCircle2 className="h-4 w-4 text-wine-700 group-hover:text-white transition-colors" />
                    </div>
                    <span className="text-gray-600 font-medium">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right - Decorative cards */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative">
                {/* Background decoration */}
                <div className="absolute -inset-4 bg-gradient-to-br from-wine-100/50 to-gold-100/30 rounded-3xl blur-2xl" />

                {/* Main card */}
                <div className="relative bg-white rounded-3xl p-8 shadow-xl shadow-wine-700/5 border border-wine-50">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-14 h-14 bg-gradient-to-br from-wine-700 to-wine-800 rounded-2xl flex items-center justify-center shadow-lg shadow-wine-700/20">
                      <Sparkles className="h-7 w-7 text-white" />
                    </div>
                    <div>
                      <h3
                        className="text-xl font-bold text-dark-900"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        Excellence Driven
                      </h3>
                      <p className="text-gray-400 text-sm">
                        Industry-leading standards
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {[
                      { label: "Guest Satisfaction", value: "98%" },
                      { label: "Staff Retention", value: "95%" },
                      { label: "Revenue Growth", value: "40%" },
                    ].map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + index * 0.15 }}
                      >
                        <div className="flex justify-between mb-2">
                          <span className="text-sm text-gray-600">
                            {item.label}
                          </span>
                          <span className="text-sm font-bold text-wine-700">
                            {item.value}
                          </span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-gradient-to-r from-wine-700 to-wine-500 rounded-full"
                            initial={{ width: 0 }}
                            whileInView={{ width: item.value }}
                            viewport={{ once: true }}
                            transition={{
                              duration: 1,
                              delay: 0.7 + index * 0.15,
                            }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Floating accent card */}
                <motion.div
                  className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-xl shadow-wine-700/10 border border-wine-50"
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-gold-300 to-gold-500 rounded-xl flex items-center justify-center">
                      <span className="text-white text-xl font-bold">★</span>
                    </div>
                    <div>
                      <div className="text-dark-900 font-bold text-lg">
                        10+ Years
                      </div>
                      <div className="text-gray-400 text-xs">
                        Industry Experience
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-dark-900" />
        <div className="absolute inset-0 bg-gradient-to-b from-wine-950/30 to-transparent" />

        {/* Animated background shapes */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-wine-700/10 blur-3xl"
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 5, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full bg-gold-400/10 blur-3xl"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 7, repeat: Infinity, delay: 1 }}
        />

        {/* Floating decorative elements */}
        <motion.div
          className="absolute top-20 right-[15%] w-3 h-3 border border-wine-500/30 rotate-45"
          animate={{ y: [0, -20, 0], opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 5, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 left-[20%] w-2 h-2 rounded-full bg-gold-400/30"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity, delay: 2 }}
        />

        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2 mb-6"
          >
            <Sparkles className="h-5 w-5 text-wine-400" />
            <span className="text-wine-400 text-sm font-medium tracking-[0.2em] uppercase">
              Start Your Journey
            </span>
            <Sparkles className="h-5 w-5 text-wine-400" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Ready to Experience{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-wine-400 to-gold-400">
              Luxury
            </span>
            ?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Book your stay today and enjoy premium hospitality services that
            redefine comfort and elegance
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Link
              href="/rooms"
              className="group relative inline-flex items-center gap-2 px-10 py-4 bg-gradient-to-r from-wine-700 to-wine-800 text-white rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-wine-700/30 transition-all duration-300 hover:scale-105 overflow-hidden"
            >
              <span className="relative z-10">View Rooms & Rates</span>
              <ArrowRight className="relative z-10 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-wine-800 to-wine-900 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
            <button
              onClick={() => setBookingOpen(true)}
              className="inline-flex items-center gap-2 px-10 py-4 border border-white/20 text-white rounded-full font-semibold text-lg hover:bg-white/10 hover:border-white/40 transition-all duration-300 backdrop-blur-sm"
            >
              Book Now
            </button>
          </motion.div>
        </div>
      </section>

      {/* Booking Modal */}
      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}

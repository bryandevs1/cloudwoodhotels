"use client";

import BlobBackground from "@/components/BlobBackground";
import {
  Hotel,
  Building2,
  Home,
  Calendar,
  TreePine,
  Users,
  Eye,
  Target,
  Star,
  Shield,
  Lightbulb,
  Heart,
  Leaf,
  ArrowRight,
  CheckCircle2,
  Award,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutPage() {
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
      title: "Parks & Recreational Facilities",
      description:
        "Management of parks and leisure spaces, focusing on safety, cleanliness, customer experience, and sustainable operations.",
    },
    {
      icon: <Users className="h-7 w-7" />,
      title: "Hospitality Support Services",
      description:
        "Consulting, staff training, operational audits, SOP development, and brand positioning.",
    },
  ];

  const coreValues = [
    {
      icon: <Star className="h-6 w-6" />,
      title: "Excellence",
      description: "Commitment to superior service delivery",
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Integrity",
      description: "Transparency and professionalism in all engagements",
    },
    {
      icon: <Lightbulb className="h-6 w-6" />,
      title: "Innovation",
      description: "Modern solutions for evolving hospitality needs",
    },
    {
      icon: <Heart className="h-6 w-6" />,
      title: "Customer Focus",
      description: "Guests and partners at the center of our operations",
    },
    {
      icon: <Leaf className="h-6 w-6" />,
      title: "Sustainability",
      description:
        "Responsible management of people, properties, and environments",
    },
  ];

  const whyUs = [
    "Experienced hospitality professionals",
    "Customized management solutions",
    "Strong operational controls and reporting",
    "Focus on quality, safety, and guest satisfaction",
  ];

  return (
    <div className="relative bg-cream-50">
      {/* Hero Banner */}
      <section className="relative pt-32 pb-24 overflow-hidden bg-dark-900">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-950 via-dark-900 to-dark-800" />
        <div className="absolute inset-0 bg-gradient-to-t from-wine-950/30 via-transparent to-transparent" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(155,34,63,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(155,34,63,0.3) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        {/* Floating shapes */}
        <motion.div
          className="absolute top-20 right-[10%] w-72 h-72 rounded-full bg-wine-700/10 blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.svg
          className="absolute top-32 right-[15%] w-16 h-16 text-wine-500/20"
          viewBox="0 0 24 24"
          fill="currentColor"
          animate={{ y: [0, -20, 0], rotate: [0, 180, 360] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </motion.svg>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-2 mb-6"
          >
            <div className="h-px w-8 bg-wine-500" />
            <span className="text-wine-400 text-sm font-medium tracking-[0.2em] uppercase">
              Our Story
            </span>
            <div className="h-px w-8 bg-wine-500" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            About{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-wine-400 via-wine-500 to-gold-400">
              Cloudwood
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed"
          >
            Hospitality Management & Services Company
          </motion.p>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-cream-50 to-transparent" />
      </section>

      {/* Company Overview */}
      <section className="relative py-24 overflow-hidden">
        <BlobBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left - Image placeholder */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-br from-wine-100/50 to-gold-100/30 rounded-3xl blur-2xl" />
              <div className="relative rounded-3xl overflow-hidden border border-wine-100/50 shadow-2xl shadow-wine-700/10">
                <Image
                  src="/pic4.jpg"
                  alt="Luxury hotel room"
                  width={600}
                  height={500}
                  className="rounded-xl py-5 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/40 via-transparent to-transparent" />
              </div>

              {/* Floating card */}
              <motion.div
                className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-5 shadow-xl shadow-wine-700/10 border border-wine-50"
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-wine-700 to-wine-800 rounded-xl flex items-center justify-center">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-dark-900 font-bold text-lg">
                      Trusted
                    </div>
                    <div className="text-gray-400 text-xs">
                      Across Africa & Beyond
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right - Content */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="h-px w-8 bg-wine-700" />
                <span className="text-wine-700 text-sm font-medium tracking-[0.2em] uppercase">
                  Who We Are
                </span>
              </div>

              <h2
                className="text-4xl md:text-5xl font-bold text-dark-900 mb-6 leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Company <span className="text-gradient">Overview</span>
              </h2>

              <p className="text-gray-500 text-lg leading-relaxed mb-6">
                Cloudwood Hotels Ltd is a professional hospitality management
                firm dedicated to delivering exceptional guest experiences and
                sustainable operational excellence. We specialize in the
                planning, management, and operation of hospitality assets across
                diverse segments, combining industry expertise with innovative
                service delivery.
              </p>

              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                Our goal is to enhance value for property owners while ensuring
                comfort, consistency, and memorable experiences for guests.
              </p>

              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-wine-700 to-wine-800 text-white rounded-full font-semibold hover:shadow-2xl hover:shadow-wine-700/30 transition-all duration-300 hover:scale-105"
              >
                <span>Get in Touch</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-dark-900" />
        <div className="absolute inset-0 bg-gradient-to-r from-wine-950/40 to-transparent" />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(155,34,63,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(155,34,63,0.5) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10">
            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative group"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-wine-700/20 to-gold-400/10 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-10 hover:border-wine-500/30 transition-all duration-500">
                <div className="w-16 h-16 bg-gradient-to-br from-wine-700 to-wine-800 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-wine-700/20">
                  <Eye className="h-8 w-8 text-white" />
                </div>
                <h3
                  className="text-3xl font-bold text-white mb-4"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Our Vision
                </h3>
                <p className="text-gray-400 text-lg leading-relaxed">
                  To become a trusted hospitality management brand known for
                  excellence, innovation, and guest-centric service across
                  Africa and beyond.
                </p>
              </div>
            </motion.div>

            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative group"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-gold-400/10 to-wine-700/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-10 hover:border-wine-500/30 transition-all duration-500">
                <div className="w-16 h-16 bg-gradient-to-br from-gold-500 to-gold-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-gold-500/20">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <h3
                  className="text-3xl font-bold text-white mb-4"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Our Mission
                </h3>
                <p className="text-gray-400 text-lg leading-relaxed">
                  To deliver high-quality hospitality solutions that maximize
                  asset performance, elevate guest experiences, and promote
                  sustainable growth for our partners.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="relative py-28 overflow-hidden">
        <BlobBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center justify-center gap-2 mb-4"
            >
              <div className="h-px w-8 bg-wine-700" />
              <span className="text-wine-700 text-sm font-medium tracking-[0.2em] uppercase">
                What We Offer
              </span>
              <div className="h-px w-8 bg-wine-700" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-dark-900 mb-5"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Our <span className="text-gradient">Services</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed"
            >
              Comprehensive hospitality management services across every segment
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-wine-700/20 to-gold-400/10 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-gray-100 hover:border-wine-200/50 transition-all duration-500 hover:shadow-2xl hover:shadow-wine-700/10">
                  <div className="relative mb-6">
                    <div className="w-14 h-14 bg-gradient-to-br from-wine-50 to-wine-100 rounded-2xl flex items-center justify-center text-wine-700 group-hover:from-wine-700 group-hover:to-wine-800 group-hover:text-white transition-all duration-500 group-hover:shadow-lg group-hover:shadow-wine-700/20 group-hover:scale-110">
                      {service.icon}
                    </div>
                  </div>
                  <h3
                    className="text-xl font-bold mb-3 text-dark-900 group-hover:text-wine-700 transition-colors duration-300"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {service.title}
                  </h3>
                  <p className="text-gray-500 leading-relaxed text-sm">
                    {service.description}
                  </p>
                  <div className="mt-6 h-0.5 w-0 group-hover:w-12 bg-gradient-to-r from-wine-700 to-gold-400 rounded-full transition-all duration-500" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="relative py-28 overflow-hidden bg-cream-100">
        <BlobBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center justify-center gap-2 mb-4"
            >
              <div className="h-px w-8 bg-wine-700" />
              <span className="text-wine-700 text-sm font-medium tracking-[0.2em] uppercase">
                What We Stand For
              </span>
              <div className="h-px w-8 bg-wine-700" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-dark-900 mb-5"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Core <span className="text-gradient">Values</span>
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {coreValues.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group text-center"
              >
                <div className="bg-white rounded-2xl p-6 border border-gray-100 hover:border-wine-200/50 hover:shadow-xl hover:shadow-wine-700/10 transition-all duration-500">
                  <div className="w-14 h-14 mx-auto bg-gradient-to-br from-wine-50 to-wine-100 rounded-2xl flex items-center justify-center text-wine-700 mb-4 group-hover:from-wine-700 group-hover:to-wine-800 group-hover:text-white transition-all duration-500 group-hover:scale-110">
                    {value.icon}
                  </div>
                  <h3
                    className="text-lg font-bold text-dark-900 mb-2"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {value.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="relative py-28 overflow-hidden">
        <BlobBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="h-px w-8 bg-wine-700" />
                <span className="text-wine-700 text-sm font-medium tracking-[0.2em] uppercase">
                  Why Us
                </span>
              </div>

              <h2
                className="text-4xl md:text-5xl font-bold text-dark-900 mb-6 leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Why <span className="text-gradient">Cloudwood Hotels</span>
              </h2>

              <p className="text-gray-500 text-lg leading-relaxed mb-10">
                We combine deep hospitality expertise with innovative management
                solutions to deliver exceptional results for property owners and
                unforgettable experiences for guests.
              </p>

              <div className="space-y-5">
                {whyUs.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-wine-50 flex items-center justify-center group-hover:bg-wine-700 transition-colors duration-300">
                      <CheckCircle2 className="h-4 w-4 text-wine-700 group-hover:text-white transition-colors" />
                    </div>
                    <span className="text-gray-600 font-medium">{item}</span>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="mt-10"
              >
                <Link
                  href="/rooms"
                  className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-wine-700 to-wine-800 text-white rounded-full font-semibold hover:shadow-2xl hover:shadow-wine-700/30 transition-all duration-300 hover:scale-105"
                >
                  <span>Explore Rooms</span>
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </motion.div>

            {/* Right - Image */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-br from-wine-100/50 to-gold-100/30 rounded-3xl blur-2xl" />
              <div className="relative rounded-3xl overflow-hidden border border-wine-100/50 shadow-2xl shadow-wine-700/10">
                <Image
                  src="/pic2.jpg"
                  alt="Luxury hotel room"
                  width={600}
                  height={500}
                  className="rounded-xl py-5 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/40 via-transparent to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 bg-dark-900" />
        <div className="absolute inset-0 bg-gradient-to-b from-wine-950/30 to-transparent" />
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-wine-700/10 blur-3xl"
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 5, repeat: Infinity }}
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
              Partner With Us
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
            Ready to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-wine-400 to-gold-400">
              Collaborate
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
            Let us help you maximize the potential of your hospitality property
            with world-class management
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Link
              href="/contact"
              className="group relative inline-flex items-center gap-2 px-10 py-4 bg-gradient-to-r from-wine-700 to-wine-800 text-white rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-wine-700/30 transition-all duration-300 hover:scale-105 overflow-hidden"
            >
              <span className="relative z-10">Contact Us Today</span>
              <ArrowRight className="relative z-10 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-wine-800 to-wine-900 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
            <Link
              href="/rooms"
              className="inline-flex items-center gap-2 px-10 py-4 border border-white/20 text-white rounded-full font-semibold text-lg hover:bg-white/10 hover:border-white/40 transition-all duration-300 backdrop-blur-sm"
            >
              View Rooms
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

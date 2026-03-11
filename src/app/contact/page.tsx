"use client";

import { useState } from "react";
import BlobBackground from "@/components/BlobBackground";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Clock,
  Globe,
  User,
  MessageSquare,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      formData.subject || "Inquiry from Website",
    );
    const body = encodeURIComponent(
      `Dear Cloudwood Hotels,\n\n${formData.message}\n\n---\nFrom: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}`,
    );

    window.location.href = `mailto:cloudwoodhotels@gmail.com?subject=${subject}&body=${body}`;
  };

  const contactInfo = [
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Lagos Office",
      details: [
        "11 Chief Matones Way",
        "University View, Alasia",
        "Lekki, Lagos",
      ],
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Dubai Office",
      details: ["DMC Tower", "Sheikh Zayed", "Dubai, UAE"],
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: "Phone",
      details: ["+234 807 672 4344"],
    },
    {
      icon: <Mail className="h-6 w-6" />,
      title: "Email",
      details: ["cloudwoodhotels@gmail.com", "inquiry@cloudwoodhotels.com"],
    },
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

        <motion.div
          className="absolute top-20 right-[10%] w-72 h-72 rounded-full bg-wine-700/10 blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-2 mb-6"
          >
            <div className="h-px w-8 bg-wine-500" />
            <span className="text-wine-400 text-sm font-medium tracking-[0.2em] uppercase">
              Get in Touch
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
            Contact{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-wine-400 via-wine-500 to-gold-400">
              Us
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed"
          >
            We&apos;d love to hear from you. Reach out for inquiries,
            reservations, or partnership opportunities
          </motion.p>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-cream-50 to-transparent" />
      </section>

      {/* Contact Info Cards */}
      <section className="relative py-20 overflow-hidden">
        <BlobBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <div className="bg-white rounded-2xl p-6 border border-gray-100 hover:border-wine-200/50 hover:shadow-xl hover:shadow-wine-700/10 transition-all duration-500 text-center h-full">
                  <div className="w-14 h-14 mx-auto bg-gradient-to-br from-wine-50 to-wine-100 rounded-2xl flex items-center justify-center text-wine-700 mb-4 group-hover:from-wine-700 group-hover:to-wine-800 group-hover:text-white transition-all duration-500">
                    {info.icon}
                  </div>
                  <h3
                    className="text-lg font-bold text-dark-900 mb-3"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {info.title}
                  </h3>
                  {info.details.map((detail, i) => (
                    <p
                      key={i}
                      className="text-gray-500 text-sm leading-relaxed"
                    >
                      {detail}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Contact Form & Map Area */}
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="h-px w-8 bg-wine-700" />
                <span className="text-wine-700 text-sm font-medium tracking-[0.2em] uppercase">
                  Send a Message
                </span>
              </div>

              <h2
                className="text-3xl md:text-4xl font-bold text-dark-900 mb-8"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                We&apos;d Love to{" "}
                <span className="text-gradient">Hear From You</span>
              </h2>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:border-wine-500 focus:ring-2 focus:ring-wine-500/20 outline-none transition-all text-sm text-gray-800"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="john@example.com"
                        className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:border-wine-500 focus:ring-2 focus:ring-wine-500/20 outline-none transition-all text-sm text-gray-800"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+234 800 000 0000"
                        className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:border-wine-500 focus:ring-2 focus:ring-wine-500/20 outline-none transition-all text-sm text-gray-800"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subject
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:border-wine-500 focus:ring-2 focus:ring-wine-500/20 outline-none transition-all text-sm text-gray-800 bg-white"
                      >
                        <option value="">Select Subject</option>
                        <option value="Room Reservation">
                          Room Reservation
                        </option>
                        <option value="Event Hall Booking">
                          Event Hall Booking
                        </option>
                        <option value="Partnership Inquiry">
                          Partnership Inquiry
                        </option>
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Feedback">Feedback</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="How can we help you?"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-wine-500 focus:ring-2 focus:ring-wine-500/20 outline-none transition-all text-sm text-gray-800 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="group w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-wine-700 to-wine-800 text-white rounded-xl font-semibold hover:shadow-xl hover:shadow-wine-700/25 transition-all duration-300 hover:from-wine-800 hover:to-wine-900"
                >
                  <Send className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  Send Message
                </button>

                <p className="text-xs text-center text-gray-400">
                  This will open your mail app with the message pre-filled
                </p>
              </form>
            </motion.div>

            {/* Right side - Info panel */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-br from-wine-100/50 to-gold-100/30 rounded-3xl blur-2xl" />
              <div className="relative bg-white rounded-3xl p-8 border border-wine-50 shadow-xl shadow-wine-700/5 h-full">
                <h3
                  className="text-2xl font-bold text-dark-900 mb-8"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Quick <span className="text-gradient">Info</span>
                </h3>

                <div className="space-y-8">
                  {/* Hours */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-wine-50 to-wine-100 rounded-xl flex items-center justify-center text-wine-700 shrink-0">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-dark-900 mb-1">
                        Operating Hours
                      </h4>
                      <p className="text-gray-500 text-sm">
                        24/7 — Always Open
                      </p>
                      <p className="text-gray-500 text-sm">
                        Front desk available round the clock
                      </p>
                    </div>
                  </div>

                  {/* Locations */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-wine-50 to-wine-100 rounded-xl flex items-center justify-center text-wine-700 shrink-0">
                      <Globe className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-dark-900 mb-1">
                        Locations
                      </h4>
                      <p className="text-gray-500 text-sm">Lagos, Nigeria</p>
                      <p className="text-gray-500 text-sm">Dubai, UAE</p>
                    </div>
                  </div>

                  {/* Direct Contact */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-wine-50 to-wine-100 rounded-xl flex items-center justify-center text-wine-700 shrink-0">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-dark-900 mb-1">
                        Direct Line
                      </h4>
                      <a
                        href="tel:+2348076724344"
                        className="text-wine-700 text-sm font-medium hover:text-wine-800 transition-colors"
                      >
                        +234 807 672 4344
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-wine-50 to-wine-100 rounded-xl flex items-center justify-center text-wine-700 shrink-0">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-dark-900 mb-1">
                        Email Us
                      </h4>
                      <a
                        href="mailto:cloudwoodhotels@gmail.com"
                        className="text-wine-700 text-sm font-medium hover:text-wine-800 transition-colors"
                      >
                        cloudwoodhotels@gmail.com
                      </a>
                    </div>
                  </div>
                </div>

                {/* Decorative divider */}
                <div className="my-8 h-px bg-gradient-to-r from-transparent via-wine-200 to-transparent" />

                {/* Quick booking CTA */}
                <div className="text-center">
                  <p className="text-gray-500 text-sm mb-4">
                    Want to make a reservation?
                  </p>
                  <a
                    href="/rooms"
                    className="group inline-flex items-center gap-2 text-wine-700 font-semibold hover:text-wine-800 transition-colors"
                  >
                    View Rooms & Book
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-dark-900" />
        <div className="absolute inset-0 bg-gradient-to-b from-wine-950/30 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2 mb-6"
          >
            <Sparkles className="h-5 w-5 text-wine-400" />
            <span className="text-wine-400 text-sm font-medium tracking-[0.2em] uppercase">
              Find Us
            </span>
            <Sparkles className="h-5 w-5 text-wine-400" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white mb-10"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-wine-400 to-gold-400">
              Locations
            </span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="grid md:grid-cols-2 gap-8"
          >
            {/* Lagos */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-left hover:border-wine-500/30 transition-all duration-500">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-wine-700 to-wine-800 rounded-xl flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-white" />
                </div>
                <h3
                  className="text-xl font-bold text-white"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Lagos, Nigeria
                </h3>
              </div>
              <p className="text-gray-400 leading-relaxed">
                11 Chief Matones Way, University View, Alasia, Lekki, Lagos
              </p>
            </div>

            {/* Dubai */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-left hover:border-wine-500/30 transition-all duration-500">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-gold-500 to-gold-600 rounded-xl flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-white" />
                </div>
                <h3
                  className="text-xl font-bold text-white"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Dubai, UAE
                </h3>
              </div>
              <p className="text-gray-400 leading-relaxed">
                DMC Tower, Sheikh Zayed, Dubai
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

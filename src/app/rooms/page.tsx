"use client";

import { useState } from "react";
import BlobBackground from "@/components/BlobBackground";
import BookingModal from "@/components/BookingModal";
import {
  Bed,
  Users,
  Bath,
  Wifi,
  Coffee,
  Tv,
  AirVent,
  Car,
  UtensilsCrossed,
  Music,
  Sparkles as SparklesIcon,
  ArrowRight,
  Star,
  CheckCircle2,
} from "lucide-react";
import { motion } from "framer-motion";

interface Room {
  title: string;
  price: number;
  image: string;
  description: string;
  features: string[];
  amenities: string[];
  isEvent?: boolean;
}

export default function RoomsPage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<{
    title: string;
    price: number;
  } | null>(null);

  const rooms: Room[] = [
    {
      title: "Standard Room",
      price: 22000,
      image:
        "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
      description:
        "A comfortable and well-appointed room perfect for business travelers and short stays. Enjoy modern amenities in a relaxing atmosphere.",
      features: ["King Bed", "2 Guests", "En-suite Bath", "Free Wi-Fi"],
      amenities: [
        "Air Conditioning",
        "Flat Screen TV",
        "Room Service",
        "Parking",
      ],
    },
    {
      title: "Deluxe Room",
      price: 25000,
      image:
        "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
      description:
        "Upgraded elegance with extra space and premium furnishings. Ideal for guests seeking a superior level of comfort and style.",
      features: ["King Bed", "3 Guests", "Luxury Bath", "Free Wi-Fi"],
      amenities: ["Air Conditioning", "Smart TV", "Mini Bar", "Breakfast"],
    },
    {
      title: "Executive Suite",
      price: 40000,
      image:
        "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
      description:
        "Our finest accommodation featuring a spacious living area, premium amenities, and exceptional views. The ultimate in luxury and comfort.",
      features: ["King Suite", "4 Guests", "Jacuzzi Bath", "Free Wi-Fi"],
      amenities: ["Climate Control", '65" Smart TV', "Full Bar", "VIP Dining"],
    },
  ];

  const eventHall: Room = {
    title: "Event Hall",
    price: 1000000,
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80",
    description:
      "A grand event space perfect for weddings, conferences, and celebrations. Package includes professional DJ services and full decoration setup.",
    features: [
      "500+ Capacity",
      "Full Sound System",
      "Stage & Lighting",
      "Parking",
    ],
    amenities: [
      "DJ Included",
      "Decoration Included",
      "Catering Available",
      "Security",
    ],
    isEvent: true,
  };

  const openBooking = (title: string, price: number) => {
    setSelectedRoom({ title, price });
    setBookingOpen(true);
  };

  const featureIcons = [Bed, Users, Bath, Wifi];
  const amenityIcons = [AirVent, Tv, Coffee, Car, UtensilsCrossed, Music];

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
              Rooms & Rates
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
            Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-wine-400 via-wine-500 to-gold-400">
              Rooms
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed"
          >
            Choose from our carefully curated accommodations designed for
            comfort, style, and unforgettable experiences
          </motion.p>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-cream-50 to-transparent" />
      </section>

      {/* Room Cards */}
      <section className="relative py-20 overflow-hidden">
        <BlobBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="space-y-20">
            {rooms.map((room, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7 }}
                className={`grid lg:grid-cols-2 gap-10 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Image */}
                <div
                  className={`relative group ${
                    index % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <div className="absolute -inset-4 bg-gradient-to-br from-wine-100/50 to-gold-100/30 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative rounded-3xl overflow-hidden border border-wine-100/50 shadow-xl shadow-wine-700/5">
                    <img
                      src={room.image}
                      alt={room.title}
                      className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-900/50 via-transparent to-transparent" />
                    <div className="absolute top-4 right-4 bg-wine-700/90 backdrop-blur-sm text-white px-5 py-2.5 rounded-full font-bold text-sm border border-wine-600/50">
                      ₦{room.price.toLocaleString()}
                      {room.isEvent ? "" : "/night"}
                    </div>

                    {/* Rating badge */}
                    <div className="absolute top-4 left-4 flex items-center gap-1 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
                      <Star className="h-3.5 w-3.5 fill-gold-400 text-gold-400" />
                      <span className="text-sm font-semibold text-dark-900">
                        5.0
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <h3
                    className="text-3xl md:text-4xl font-bold text-dark-900 mb-4"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {room.title}
                  </h3>
                  <p className="text-gray-500 text-lg leading-relaxed mb-6">
                    {room.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-3 mb-6">
                    {room.features.map((feature, i) => {
                      const Icon = featureIcons[i] || Bed;
                      return (
                        <span
                          key={i}
                          className="flex items-center gap-2 text-sm text-gray-600 bg-white px-4 py-2 rounded-full border border-gray-100 shadow-sm"
                        >
                          <Icon className="h-4 w-4 text-wine-600" />
                          {feature}
                        </span>
                      );
                    })}
                  </div>

                  {/* Amenities */}
                  <div className="space-y-3 mb-8">
                    {room.amenities.map((amenity, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 text-gray-600"
                      >
                        <CheckCircle2 className="h-4 w-4 text-wine-600 shrink-0" />
                        <span className="text-sm">{amenity}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => openBooking(room.title, room.price)}
                    className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-wine-700 to-wine-800 text-white rounded-full font-semibold hover:shadow-2xl hover:shadow-wine-700/30 transition-all duration-300 hover:scale-105"
                  >
                    <span>Book Now</span>
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Hall - Full width feature */}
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
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="h-px w-8 bg-wine-500" />
                <span className="text-wine-400 text-sm font-medium tracking-[0.2em] uppercase">
                  Events & Celebrations
                </span>
              </div>

              <h2
                className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {eventHall.title}
              </h2>

              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                {eventHall.description}
              </p>

              <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-wine-400 to-gold-400 mb-8">
                ₦{eventHall.price.toLocaleString()}
                <span className="text-lg text-gray-400 ml-2">
                  including DJ & Decoration
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {eventHall.features.map((feature, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 text-gray-300"
                  >
                    <CheckCircle2 className="h-4 w-4 text-wine-500 shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
                {eventHall.amenities.map((amenity, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 text-gray-300"
                  >
                    <CheckCircle2 className="h-4 w-4 text-gold-400 shrink-0" />
                    <span className="text-sm">{amenity}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => openBooking(eventHall.title, eventHall.price)}
                className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-wine-700 to-wine-800 text-white rounded-full font-semibold hover:shadow-2xl hover:shadow-wine-700/30 transition-all duration-300 hover:scale-105"
              >
                <span>Book Event Hall</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-wine-700/20 to-gold-400/10 rounded-3xl blur-2xl" />
              <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                <img
                  src={eventHall.image}
                  alt="Event Hall"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/40 via-transparent to-transparent" />
              </div>

              {/* Floating card */}
              <motion.div
                className="absolute -bottom-6 -left-6 bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10 shadow-2xl"
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-gold-400 to-gold-600 rounded-xl flex items-center justify-center">
                    <SparklesIcon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-white font-bold text-lg">
                      All Inclusive
                    </div>
                    <div className="text-gray-400 text-xs">
                      DJ + Decoration included
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Booking Modal */}
      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        roomTitle={selectedRoom?.title}
        roomPrice={selectedRoom?.price}
      />
    </div>
  );
}

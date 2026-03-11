"use client";

import { useState } from "react";
import { X, Mail, User, Phone, Calendar, BedDouble, Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  roomTitle?: string;
  roomPrice?: number;
}

const BookingModal = ({
  isOpen,
  onClose,
  roomTitle,
  roomPrice,
}: BookingModalProps) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    guests: "1",
    roomType: roomTitle || "",
    specialRequests: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Booking Request - ${formData.roomType || "Room"} | Cloudwood Hotels`,
    );

    const body = encodeURIComponent(
      `Dear Cloudwood Hotels,\n\nI would like to make a reservation with the following details:\n\n` +
        `Full Name: ${formData.fullName}\n` +
        `Email: ${formData.email}\n` +
        `Phone: ${formData.phone}\n` +
        `Check-in Date: ${formData.checkIn}\n` +
        `Check-out Date: ${formData.checkOut}\n` +
        `Number of Guests: ${formData.guests}\n` +
        `Room Type: ${formData.roomType}\n` +
        `${roomPrice ? `Room Rate: ₦${roomPrice.toLocaleString()}/night\n` : ""}` +
        `${formData.specialRequests ? `Special Requests: ${formData.specialRequests}\n` : ""}` +
        `\nPlease confirm my reservation at your earliest convenience.\n\nThank you.`,
    );

    window.location.href = `mailto:cloudwoodhotels@gmail.com?subject=${subject}&body=${body}`;
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-dark-950/70 backdrop-blur-sm" />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl shadow-wine-700/20 border border-wine-100/50"
          >
            {/* Header */}
            <div className="sticky top-0 bg-white/90 backdrop-blur-xl rounded-t-3xl border-b border-gray-100 p-6 flex items-center justify-between z-10">
              <div>
                <h2
                  className="text-2xl font-bold text-dark-900"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Book Your Stay
                </h2>
                {roomTitle && (
                  <p className="text-wine-600 text-sm mt-1 font-medium">
                    {roomTitle}
                    {roomPrice && ` — ₦${roomPrice.toLocaleString()}/night`}
                  </p>
                )}
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-wine-50 flex items-center justify-center text-gray-400 hover:text-wine-700 transition-all duration-300"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:border-wine-500 focus:ring-2 focus:ring-wine-500/20 outline-none transition-all text-sm text-gray-800"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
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

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+234 800 000 0000"
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:border-wine-500 focus:ring-2 focus:ring-wine-500/20 outline-none transition-all text-sm text-gray-800"
                  />
                </div>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Check-in
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="date"
                      name="checkIn"
                      value={formData.checkIn}
                      onChange={handleChange}
                      required
                      className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:border-wine-500 focus:ring-2 focus:ring-wine-500/20 outline-none transition-all text-sm text-gray-800"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Check-out
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="date"
                      name="checkOut"
                      value={formData.checkOut}
                      onChange={handleChange}
                      required
                      className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:border-wine-500 focus:ring-2 focus:ring-wine-500/20 outline-none transition-all text-sm text-gray-800"
                    />
                  </div>
                </div>
              </div>

              {/* Guests & Room Type */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Guests
                  </label>
                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-wine-500 focus:ring-2 focus:ring-wine-500/20 outline-none transition-all text-sm text-gray-800 bg-white"
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n} Guest{n > 1 ? "s" : ""}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Room Type
                  </label>
                  <div className="relative">
                    <BedDouble className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <select
                      name="roomType"
                      value={formData.roomType}
                      onChange={handleChange}
                      required
                      className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:border-wine-500 focus:ring-2 focus:ring-wine-500/20 outline-none transition-all text-sm text-gray-800 bg-white"
                    >
                      <option value="">Select Room</option>
                      <option value="Standard Room">
                        Standard Room — ₦22,000
                      </option>
                      <option value="Deluxe Room">Deluxe Room — ₦25,000</option>
                      <option value="Executive Suite">
                        Executive Suite — ₦40,000
                      </option>
                      <option value="Event Hall">
                        Event Hall — ₦1,000,000
                      </option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Special Requests */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Special Requests{" "}
                  <span className="text-gray-400">(optional)</span>
                </label>
                <textarea
                  name="specialRequests"
                  value={formData.specialRequests}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Any special requirements..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-wine-500 focus:ring-2 focus:ring-wine-500/20 outline-none transition-all text-sm text-gray-800 resize-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-wine-700 to-wine-800 text-white rounded-xl font-semibold text-base hover:shadow-xl hover:shadow-wine-700/25 transition-all duration-300 hover:from-wine-800 hover:to-wine-900 group"
              >
                <Send className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                Send Booking Request
              </button>

              <p className="text-xs text-center text-gray-400 leading-relaxed">
                Clicking &quot;Send&quot; will open your mail app with your
                booking details pre-filled. Simply press send from there.
              </p>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BookingModal;

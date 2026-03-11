"use client";

import BlobBackground from "@/components/BlobBackground";
import { motion } from "framer-motion";
import Link from "next/link";

export default function TermsPage() {
  const sections = [
    {
      title: "1. Acceptance of Terms",
      content:
        "By accessing and using the Cloudwood Hotels Ltd website and services, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you must not use our services. These terms apply to all visitors, guests, users, and others who access or use our services.",
    },
    {
      title: "2. Services Description",
      content:
        "Cloudwood Hotels Ltd provides hospitality management and services including but not limited to: hotel management, resort management, serviced apartments, event hall management, parks and recreational facility management, and hospitality support services. We reserve the right to modify, suspend, or discontinue any aspect of our services at any time without prior notice.",
    },
    {
      title: "3. Reservations & Bookings",
      content:
        "All reservations are subject to availability and confirmation by Cloudwood Hotels Ltd. Room rates are quoted in Nigerian Naira (₦) and are subject to change without notice. A valid form of identification is required at check-in. Guests must be at least 18 years of age to make a reservation. We reserve the right to cancel or modify reservations in the event of pricing errors or system malfunctions.",
    },
    {
      title: "4. Payment Terms",
      content:
        "Payment for reservations must be made in accordance with the terms specified at the time of booking. Accepted payment methods will be communicated during the reservation process. All charges are exclusive of applicable taxes unless stated otherwise. Late payments may incur additional charges. Cloudwood Hotels Ltd reserves the right to hold a security deposit upon check-in.",
    },
    {
      title: "5. Cancellation Policy",
      content:
        "Cancellation policies vary depending on the type of reservation and room selected. Guests are advised to review the specific cancellation terms at the time of booking. Generally, cancellations made within 24 hours of the scheduled check-in may incur charges. No-shows will be charged the full rate for the first night. Refunds, if applicable, will be processed within 7-14 business days.",
    },
    {
      title: "6. Guest Conduct",
      content:
        "Guests are expected to conduct themselves in a respectful and orderly manner during their stay. Cloudwood Hotels Ltd reserves the right to refuse service or remove any guest who engages in disruptive, unlawful, or inappropriate behavior. Guests are responsible for any damages caused to hotel property during their stay. Smoking policies, noise restrictions, and other house rules must be observed at all times.",
    },
    {
      title: "7. Liability Limitation",
      content:
        "Cloudwood Hotels Ltd shall not be held liable for any loss, damage, or injury to guests or their property arising from the use of our facilities, except where such loss or damage results from our proven negligence. We are not responsible for any loss of valuables not stored in designated safe facilities. Our liability in any case shall be limited to the total amount paid for the specific booking in question.",
    },
    {
      title: "8. Intellectual Property",
      content:
        "All content on the Cloudwood Hotels Ltd website, including but not limited to text, graphics, logos, images, and software, is the property of Cloudwood Hotels Ltd and is protected by applicable intellectual property laws. Unauthorized use, reproduction, or distribution of any content from our website is strictly prohibited.",
    },
    {
      title: "9. Third-Party Links",
      content:
        "Our website may contain links to third-party websites or services that are not owned or controlled by Cloudwood Hotels Ltd. We assume no responsibility for the content, privacy policies, or practices of any third-party websites. Guests access third-party links at their own risk.",
    },
    {
      title: "10. Modifications to Terms",
      content:
        "Cloudwood Hotels Ltd reserves the right to update or modify these Terms and Conditions at any time without prior notice. Changes will be effective immediately upon posting on our website. Your continued use of our services following any modifications constitutes your acceptance of the revised terms.",
    },
    {
      title: "11. Governing Law",
      content:
        "These Terms and Conditions are governed by and construed in accordance with the laws of the Federal Republic of Nigeria. Any disputes arising from or related to these terms shall be subject to the exclusive jurisdiction of the courts in Lagos, Nigeria.",
    },
    {
      title: "12. Contact Information",
      content:
        "For questions regarding these Terms and Conditions, please contact us at:\n\nCloudwood Hotels Ltd\n11 Chief Matones Way, University View, Alasia, Lekki, Lagos\nEmail: cloudwoodhotels@gmail.com\nPhone: +234 807 672 4344",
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

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-2 mb-6"
          >
            <div className="h-px w-8 bg-wine-500" />
            <span className="text-wine-400 text-sm font-medium tracking-[0.2em] uppercase">
              Legal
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
            Terms &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-wine-400 via-wine-500 to-gold-400">
              Conditions
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg text-gray-400 max-w-xl mx-auto"
          >
            Last updated: March 2026
          </motion.p>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-cream-50 to-transparent" />
      </section>

      {/* Content */}
      <section className="relative py-20 overflow-hidden">
        <BlobBackground />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl p-8 md:p-12 border border-gray-100 shadow-lg shadow-wine-700/5"
          >
            <p className="text-gray-500 text-lg leading-relaxed mb-10">
              Welcome to Cloudwood Hotels Ltd. These Terms and Conditions
              outline the rules and regulations for the use of our website and
              services. By accessing our services, you agree to comply with
              these terms.
            </p>

            <div className="space-y-10">
              {sections.map((section, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <h2
                    className="text-xl md:text-2xl font-bold text-dark-900 mb-4"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {section.title}
                  </h2>
                  <p className="text-gray-500 leading-relaxed whitespace-pre-line">
                    {section.content}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Bottom links */}
            <div className="mt-12 pt-8 border-t border-gray-100 flex flex-wrap gap-4 justify-center">
              <Link
                href="/privacy"
                className="text-wine-700 font-medium hover:text-wine-800 transition-colors text-sm"
              >
                Privacy Policy →
              </Link>
              <Link
                href="/contact"
                className="text-wine-700 font-medium hover:text-wine-800 transition-colors text-sm"
              >
                Contact Us →
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

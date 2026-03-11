"use client";

import BlobBackground from "@/components/BlobBackground";
import { motion } from "framer-motion";
import Link from "next/link";

export default function PrivacyPage() {
  const sections = [
    {
      title: "1. Information We Collect",
      content:
        "We collect information that you provide directly to us when making reservations, contacting us, or using our services. This may include:\n\n• Full name and title\n• Email address and phone number\n• Postal address and country of residence\n• Payment and billing information\n• Check-in and check-out dates\n• Guest preferences and special requests\n• Identification documents (as required by law)\n\nWe may also automatically collect certain information when you visit our website, including your IP address, browser type, device information, and browsing patterns.",
    },
    {
      title: "2. How We Use Your Information",
      content:
        "Cloudwood Hotels Ltd uses the information we collect for the following purposes:\n\n• Processing and managing your reservations\n• Providing and improving our hospitality services\n• Communicating with you about your booking, inquiries, and promotions\n• Personalizing your guest experience\n• Complying with legal and regulatory obligations\n• Preventing fraud and ensuring security\n• Conducting internal analytics and business improvements\n• Sending marketing communications (with your consent)",
    },
    {
      title: "3. Information Sharing",
      content:
        "We do not sell, trade, or rent your personal information to third parties. We may share your information in the following circumstances:\n\n• With service providers who assist in our operations (payment processors, IT support, etc.)\n• When required by law, regulation, or legal process\n• To protect the rights, property, or safety of Cloudwood Hotels Ltd, our guests, or others\n• With your explicit consent\n• In connection with a business transfer, merger, or acquisition\n\nAll third-party service providers are contractually obligated to protect your information and use it only for the purposes we specify.",
    },
    {
      title: "4. Data Security",
      content:
        "We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include encryption, secure servers, access controls, and regular security assessments. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.",
    },
    {
      title: "5. Data Retention",
      content:
        "We retain your personal information for as long as necessary to fulfill the purposes for which it was collected, including satisfying any legal, accounting, or reporting requirements. When personal information is no longer needed, we will securely delete or anonymize it. Reservation records may be retained for up to 7 years in accordance with applicable regulations.",
    },
    {
      title: "6. Your Rights",
      content:
        "Depending on your location, you may have the following rights regarding your personal information:\n\n• Right to access your personal data\n• Right to correct inaccurate or incomplete data\n• Right to request deletion of your data\n• Right to restrict or object to processing\n• Right to data portability\n• Right to withdraw consent at any time\n\nTo exercise any of these rights, please contact us using the information provided below. We will respond to your request within 30 days.",
    },
    {
      title: "7. Cookies & Tracking Technologies",
      content:
        "Our website may use cookies and similar tracking technologies to enhance your browsing experience, analyze website traffic, and understand user preferences. You can control cookie settings through your browser preferences. Disabling certain cookies may affect the functionality of our website. We use essential cookies for website operation and analytics cookies to improve our services.",
    },
    {
      title: "8. Children's Privacy",
      content:
        "Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If we become aware that we have collected personal information from a child under 18, we will take steps to delete such information promptly. Parents or guardians who believe their child has provided personal information to us should contact us immediately.",
    },
    {
      title: "9. International Data Transfers",
      content:
        "As Cloudwood Hotels Ltd operates in multiple countries including Nigeria and the UAE, your personal information may be transferred to and processed in countries other than your country of residence. We ensure that appropriate safeguards are in place to protect your information in accordance with applicable data protection laws.",
    },
    {
      title: "10. Changes to This Policy",
      content:
        "Cloudwood Hotels Ltd reserves the right to update this Privacy Policy at any time. Changes will be posted on this page with an updated revision date. We encourage you to review this policy periodically. Your continued use of our services after changes are posted constitutes your acceptance of the modified policy.",
    },
    {
      title: "11. Contact Us",
      content:
        "If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us at:\n\nCloudwood Hotels Ltd\n11 Chief Matones Way, University View, Alasia, Lekki, Lagos\nDMC Tower, Sheikh Zayed, Dubai\n\nEmail: cloudwoodhotels@gmail.com\nPhone: +234 807 672 4344",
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
            Privacy{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-wine-400 via-wine-500 to-gold-400">
              Policy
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
              At Cloudwood Hotels Ltd, we are committed to protecting your
              privacy and safeguarding your personal information. This Privacy
              Policy explains how we collect, use, disclose, and protect your
              information when you use our website and services.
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
                href="/terms"
                className="text-wine-700 font-medium hover:text-wine-800 transition-colors text-sm"
              >
                Terms & Conditions →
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

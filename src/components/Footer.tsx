"use client";

import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Hotel,
  ArrowUpRight,
} from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

const Footer = () => {
  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
  ];

  return (
    <footer className="relative bg-dark-900 text-white overflow-hidden">
      {/* Top decorative border */}
      <div className="h-px bg-gradient-to-r from-transparent via-wine-700/50 to-transparent" />

      {/* Background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-wine-700/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-wine-800/5 rounded-full blur-3xl translate-y-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Top section - brand + newsletter */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 mb-16 pb-12 border-b border-white/5">
          <div>
            <Link href="/" className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-[white] rounded-xl flex items-center justify-center">
                <Image
                  src="/clou.svg"
                  alt="Cloudwood Logo"
                  width={28}
                  height={28}
                  className="text-white"
                />{" "}
              </div>
              <span
                className="font-bold text-2xl"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Cloudwood
              </span>
            </Link>
            <p className="text-gray-400 max-w-md text-sm leading-relaxed">
              Professional hospitality management delivering exceptional guest
              experiences and sustainable excellence across Africa and beyond.
            </p>
          </div>

          <div className="flex gap-3">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-gray-400 hover:bg-wine-700 hover:text-white hover:border-wine-700 transition-all duration-300 hover:scale-110"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Links grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold tracking-[0.15em] uppercase text-wine-400 mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { label: "About Us", href: "/about" },
                { label: "Our Rooms", href: "/rooms" },
                { label: "Contact", href: "/contact" },
                { label: "Terms & Conditions", href: "/terms" },
                { label: "Privacy Policy", href: "/privacy" },
              ].map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    <span>{label}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold tracking-[0.15em] uppercase text-wine-400 mb-6">
              Services
            </h3>
            <ul className="space-y-3">
              {[
                "Hotel Management",
                "Resort Management",
                "Event Halls",
                "Consulting",
              ].map((item) => (
                <li key={item}>
                  <span className="text-gray-400 text-sm hover:text-white transition cursor-pointer">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Lagos Office */}
          <div>
            <h3 className="text-sm font-semibold tracking-[0.15em] uppercase text-wine-400 mb-6">
              Lagos Office
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-wine-500 mt-1 shrink-0" />
                <span className="text-gray-400 text-sm leading-relaxed">
                  11 Chief Matones way, University view, Alasia, Lekki, Lagos
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-wine-500 shrink-0" />
                <span className="text-gray-400 text-sm">+234 807 672 4344</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-wine-500 shrink-0" />
                <span className="text-gray-400 text-sm">
                  cloudwoodhotels@gmail.com
                </span>
              </li>
            </ul>
          </div>

          {/* Dubai Office */}
          <div>
            <h3 className="text-sm font-semibold tracking-[0.15em] uppercase text-wine-400 mb-6">
              Dubai Office
            </h3>
            <div className="flex items-start space-x-3">
              <MapPin className="h-4 w-4 text-wine-500 mt-1 shrink-0" />
              <span className="text-gray-400 text-sm leading-relaxed">
                DMC Tower, Sheikh Zayed, Dubai
              </span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Cloudwood Hotels Ltd. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

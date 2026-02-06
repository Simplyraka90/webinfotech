"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Menu, X, Phone, Mail, ChevronDown } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const menuItems = ["About", "Our Work", "Contact", "Blog"];

const services = [
  "Digital Marketing",
  "Social Media Optimization",
  "Pay Per Click (PPC)",
  "Website Development",
  "Website Design",
  "Mobile App Development",
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  const bgColor = useTransform(
    scrollY,
    [0, 80],
    ["rgba(255,255,255,0.85)", "rgba(255,255,255,0.97)"]
  );

  const shadow = useTransform(
    scrollY,
    [0, 80],
    ["0 0 0 rgba(0,0,0,0)", "0 10px 30px rgba(0,0,0,0.12)"]
  );

  return (
    <header className="fixed top-0 left-0 w-full z-50">

      {/* ================= TOP INFO BAR ================= */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white text-[11px] sm:text-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-2 flex flex-col sm:flex-row items-center justify-between gap-1 sm:gap-2">
          <p className="text-center sm:text-left">
            ⭐⭐⭐⭐⭐ <span className="font-semibold">Excellent 5/5 on Clutch</span>
          </p>

          <div className="flex flex-wrap justify-center sm:justify-end items-center gap-3">
            <span className="flex items-center gap-1">
              <Mail size={13} /> info@webbraininfotech.com
            </span>
            <span className="flex items-center gap-1">
              <Phone size={13} /> +91-11-4705-1378
            </span>
          </div>
        </div>
      </div>

      {/* ================= MAIN NAV ================= */}
      <motion.div
        style={{ backgroundColor: bgColor, boxShadow: shadow }}
        className="backdrop-blur-xl border-b"
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-3 sm:py-4 flex items-center justify-between">

          {/* ===== LOGO + BRAND ===== */}
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logobg.png"
              alt="WebBrain Infotech Logo"
              width={200}
              height={70}
              priority
              className="h-12 sm:h-14 md:h-16 w-auto object-contain"
            />

            {/* Brand text hidden on mobile */}
            <div className="hidden sm:block leading-[1.1]">
              <p className="text-xl md:text-2xl font-extrabold tracking-tight text-slate-900">
                Web <span className="text-blue-600">Brain</span>
              </p>

              <p className="text-[10px] md:text-[11px] tracking-[0.35em] font-semibold text-slate-600 uppercase mt-0.5">
                Infotech
              </p>

              <p className="mt-1 text-[9px] md:text-[10px] font-semibold tracking-wide text-orange-500 uppercase">
                Innovative Business Solution
              </p>
            </div>
          </Link>

          {/* ===== DESKTOP MENU ===== */}
          <nav className="hidden lg:flex items-center gap-8 xl:gap-10 text-sm font-semibold text-slate-700">
            {menuItems.map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase().replace(" ", "")}`}
                className="relative group"
              >
                {item}
                <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-gradient-to-r from-blue-600 to-indigo-600 transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* ===== DESKTOP CTA ===== */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+911147051378"
              className="flex items-center gap-2 font-semibold text-slate-700"
            >
              <Phone size={16} /> +91-11-4705-1378
            </a>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/contact"
              className="rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-white font-semibold shadow-lg"
            >
              Book a Call
            </motion.a>
          </div>

          {/* ===== MOBILE TOGGLE ===== */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 rounded-md hover:bg-slate-100 transition"
            aria-label="Toggle Menu"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </motion.div>

      {/* ================= SERVICES STRIP (XL ONLY) ================= */}
      <div className="hidden xl:block bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-3 grid grid-cols-6 gap-6 text-sm font-semibold text-slate-700">
          {services.map((service, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 260 }}
              className="flex items-center gap-3 cursor-pointer hover:text-blue-600"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                <ChevronDown size={14} />
              </span>
              {service}
            </motion.div>
          ))}
        </div>
      </div>

      {/* ================= MOBILE MENU ================= */}
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="lg:hidden bg-white border-b shadow-lg"
        >
          <div className="px-5 py-5 space-y-4">
            {menuItems.map((item) => (
              <Link
                key={item}
                href="/"
                onClick={() => setOpen(false)}
                className="block text-base font-semibold text-slate-800"
              >
                {item}
              </Link>
            ))}

            <a
              href="/contact"
              className="mt-4 block text-center rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 py-3 text-white font-semibold"
            >
              Book a Call
            </a>
          </div>
        </motion.div>
      )}
    </header>
  );
}

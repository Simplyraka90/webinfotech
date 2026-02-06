"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Linkedin,
  Instagram,
  Youtube,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-300 overflow-hidden">

      {/* subtle texture */}
      <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(circle_at_top,#ffffff_1px,transparent_1px)] bg-[length:18px_18px]" />

      {/* ================= MAIN FOOTER ================= */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.12 }}
        className="relative max-w-7xl mx-auto px-4 sm:px-6 py-14"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* ABOUT */}
          <motion.div variants={fadeUp}>
            <h4 className="text-orange-500 font-semibold text-base mb-4">
              About Company
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                "About",
                "Testimonial",
                "Client Result",
                "Our Team",
                "Portfolio",
                "Privacy Policy",
                "Packages",
              ].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="hover:text-white transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* SERVICES */}
          <motion.div variants={fadeUp}>
            <h4 className="text-orange-500 font-semibold text-base mb-4">
              Our Services
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                "Website Design",
                "Website Development",
                "Search Engine Optimization",
                "Pay Per Click",
                "Mobile App Development",
                "Email Marketing",
                "WordPress Development",
              ].map((item) => (
                <li key={item}>
                  <Link href="#" className="hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* RESOURCES */}
          <motion.div variants={fadeUp}>
            <h4 className="text-orange-500 font-semibold text-base mb-4">
              Resources
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                "Blog",
                "Our Team",
                "Sitemap",
                "Career",
                "Case Study",
                "Company Profile",
                "Life at WBI",
              ].map((item) => (
                <li key={item}>
                  <Link href="#" className="hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* CONTACT */}
          <motion.div variants={fadeUp}>
            <h4 className="text-orange-500 font-semibold text-base mb-4">
              Contact Details
            </h4>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-orange-400 mt-1" />
                <p>
                  H.N 40, 1st Floor, Hasanpur Village,
                  I.P Extn., New Delhi – 110092
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={18} className="text-orange-400" />
                <a href="tel:+911147051378" className="hover:text-white">
                  +91-11-4705-1378
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={18} className="text-orange-400" />
                <a href="tel:+917827742414" className="hover:text-white">
                  +91-78277-42414
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={18} className="text-orange-400" />
                <a
                  href="mailto:info@webbraininfotech.com"
                  className="hover:text-white"
                >
                  info@webbraininfotech.com
                </a>
              </div>
            </div>

            {/* SOCIAL */}
            <div className="mt-6">
              <h5 className="text-orange-500 font-semibold mb-3">
                Connect with us
              </h5>
              <div className="flex gap-4">
                {[Facebook, Linkedin, Instagram, Youtube].map(
                  (Icon, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ y: -4, scale: 1.08 }}
                      className="cursor-pointer"
                    >
                      <Icon className="text-slate-300 hover:text-white transition" />
                    </motion.div>
                  )
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* ================= BOTTOM BAR ================= */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row gap-3 items-center justify-between text-xs sm:text-sm">
          <p className="text-center sm:text-left">
            Terms & Conditions | FAQ | Privacy Policy
          </p>

          <p className="text-center sm:text-right">
            © 2010–2026 Web Brain InfoTech. All rights reserved.
          </p>
        </div>
      </div>

      {/* ================= MOBILE CONTACT BAR ================= */}
      <div className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white py-3 px-4 flex flex-wrap justify-center sm:justify-between gap-4 text-sm">
        <div className="flex items-center gap-2">
          <Phone size={16} /> +91-782-774-2414
        </div>
        <div className="flex items-center gap-2">
          <Mail size={16} /> info@webbraininfotech.com
        </div>
      </div>
    </footer>
  );
}

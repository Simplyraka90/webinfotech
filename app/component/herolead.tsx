"use client";

import { motion } from "framer-motion";

const inputClass = `
  w-full
  rounded-xl
  border border-slate-300
  bg-white
  px-4 py-3
  text-sm
  text-slate-900
  placeholder:text-slate-400
  focus:border-blue-600
  focus:ring-2 focus:ring-blue-100
  outline-none
  transition
`;

export default function HeroLead() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white">

      {/* overlays */}
      <div className="absolute inset-0 bg-black/50" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.45),transparent_45%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.35),transparent_40%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

        {/* ================= LEFT CONTENT ================= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-5"
        >
          {/* badge */}
          <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-semibold tracking-wide text-blue-300 backdrop-blur">
            Performance Marketing • PPC Experts
          </span>

          {/* heading */}
          <h1 className="text-3xl sm:text-4xl xl:text-5xl font-bold leading-snug">
            Drive{" "}
            <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Sales & Growth
            </span>{" "}
            With PPC Management
          </h1>

          {/* description */}
          <p className="max-w-xl text-sm sm:text-base text-slate-200 leading-relaxed">
            We help businesses grow through Google Ads, Facebook, Instagram &
            YouTube advertising by driving high-quality traffic, better leads
            and consistent ROI.
          </p>

          {/* bullets */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl">
            {[
              "Improve Brand Visibility",
              "Increase Quality Traffic",
              "Maximize ROI",
              "Fast & Measurable Results",
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-100"
              >
                ✔ {item}
              </div>
            ))}
          </div>

          {/* CTA text */}
          <p className="pt-1 text-sm font-semibold text-slate-100">
            Hire Our Certified PPC Experts
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="https://wa.me/911147051378"
              className="inline-flex items-center justify-center rounded-full bg-green-500 px-6 py-2.5 text-sm font-semibold text-white shadow hover:opacity-90 transition"
            >
              Chat on WhatsApp
            </a>

            <a
              href="tel:+911147051378"
              className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow hover:opacity-90 transition"
            >
              +91-11-4705-1378
            </a>
          </div>
        </motion.div>

        {/* ================= RIGHT FORM (UNCHANGED STRUCTURE) ================= */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-600/40 to-indigo-600/40 blur-3xl" />

          <div className="relative rounded-3xl bg-white p-7 sm:p-9 shadow-2xl text-slate-900">

            <div className="text-center mb-6">
              <h3 className="text-xl font-bold">
                Get In Touch With Us
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                We’ll respond within 24 hours
              </p>
            </div>

            <form className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input type="text" placeholder="Full Name *" className={inputClass} />
              <input type="email" placeholder="Email Address *" className={inputClass} />
              <input type="tel" placeholder="Mobile Number *" className={inputClass} />
              <input type="url" placeholder="Website URL" className={inputClass} />

              <select className={inputClass}>
                <option value="">Estimated Budget</option>
                <option>₹10k – ₹50k</option>
                <option>₹50k – ₹1L</option>
                <option>₹1L+</option>
              </select>

              <select className={inputClass}>
                <option value="">Service Required</option>
                <option>PPC Advertising</option>
                <option>SEO</option>
                <option>Web Development</option>
              </select>

              <textarea
                rows={3}
                placeholder="Tell us about your project"
                className={`${inputClass} sm:col-span-2 resize-none`}
              />

              <button
                type="submit"
                className="sm:col-span-2 mt-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 py-3 text-sm font-semibold text-white shadow hover:opacity-90 transition"
              >
                Submit Request
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

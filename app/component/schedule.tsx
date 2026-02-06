"use client";

import { motion } from "framer-motion";
import Image from "next/image";

/* ===== INPUT STYLE ===== */
const inputClass = `
  w-full rounded-xl
  border border-slate-300
  bg-white
  px-4 py-3
  text-sm text-slate-900
  placeholder:text-slate-400
  focus:border-blue-600
  focus:ring-2 focus:ring-blue-100
  outline-none transition
`;

/* ===== INLINE BRAND LOGOS (NO FILE NEEDED) ===== */
const ratings = [
  {
    name: "Clutch",
    rating: "5.0",
    logo: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='80' height='28'><text x='50%' y='65%' dominant-baseline='middle' text-anchor='middle' font-size='20' font-weight='700' fill='%23ef4444'>Clutch</text></svg>",
  },
  {
    name: "Google",
    rating: "4.9",
    logo: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='80' height='28'><text x='50%' y='65%' dominant-baseline='middle' text-anchor='middle' font-size='20' font-weight='700' fill='%233b82f6'>Google</text></svg>",
  },
  {
    name: "Glassdoor",
    rating: "5.0",
    logo: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='80' height='28'><text x='50%' y='65%' dominant-baseline='middle' text-anchor='middle' font-size='18' font-weight='700' fill='%2316a34a'>Glassdoor</text></svg>",
  },
  {
    name: "Sulekha",
    rating: "5.0",
    logo: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='80' height='28'><text x='50%' y='65%' dominant-baseline='middle' text-anchor='middle' font-size='18' font-weight='700' fill='%23f97316'>Sulekha</text></svg>",
  },
];

export default function ScheduleCall() {
  return (
    <section className="relative overflow-hidden bg-[#f8fafc] py-16 sm:py-20">

      {/* subtle grid background */}
      <div
        className="
          absolute inset-0 -z-10
          [background-image:linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)]
          [background-size:22px_22px]
          [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_60%,transparent_100%)]
        "
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

        {/* ================= LEFT CONTENT ================= */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="space-y-5"
        >
          <span className="inline-block rounded-full bg-blue-100 px-4 py-1.5 text-xs font-semibold tracking-wide text-blue-700">
            SCHEDULE A CALL
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
            Let’s Discuss Your <br />
            <span className="text-blue-600">Growth Strategy</span>
          </h2>

          <p className="max-w-md text-slate-600 text-sm sm:text-base leading-relaxed">
            Schedule a free consultation with our experts. Trusted globally for
            SEO, PPC, web & app development.
          </p>

          {/* ===== RATINGS (LOGOS ADDED BY ME) ===== */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md">
            {ratings.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4 }}
                className="
                  flex items-center gap-3
                  rounded-xl
                  bg-white
                  border border-slate-200
                  px-4 py-3
                  shadow-sm
                "
              >
                <Image
                  src={item.logo}
                  alt={item.name}
                  width={80}
                  height={28}
                  className="object-contain"
                />
                <div className="text-sm">
                  <p className="font-semibold text-slate-800">
                    Rating {item.rating}
                  </p>
                  <p className="text-yellow-500 leading-none text-xs">
                    ★★★★★
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ================= FORM ================= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="rounded-3xl bg-white border border-slate-200 shadow-xl p-6 sm:p-8"
        >
          <h3 className="text-lg font-bold text-slate-900 mb-5">
            Book Your Free Consultation
          </h3>

          <form className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input className={inputClass} placeholder="Your Name *" />
            <input className={inputClass} placeholder="Your Email *" />
            <input className={inputClass} placeholder="Phone *" />
            <input className={inputClass} placeholder="Website URL" />

            <select className={inputClass}>
              <option>Your Budget</option>
              <option>₹10k – ₹50k</option>
              <option>₹50k – ₹1L</option>
              <option>₹1L+</option>
            </select>

            <select className={inputClass}>
              <option>Select Services</option>
              <option>SEO</option>
              <option>PPC</option>
              <option>Web Development</option>
              <option>Mobile App</option>
            </select>

            <textarea
              className={`${inputClass} sm:col-span-2 h-28 resize-none`}
              placeholder="Tell us about your project"
            />

            <button
              type="submit"
              className="
                sm:col-span-2
                rounded-full
                bg-blue-600
                py-3.5
                text-white
                font-semibold
                hover:bg-blue-700
                focus:ring-2 focus:ring-blue-200
                transition
              "
            >
              Schedule a Call
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

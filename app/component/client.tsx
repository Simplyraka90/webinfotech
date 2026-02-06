"use client";

import { motion } from "framer-motion";
import Image from "next/image";

/* ===== REAL BRAND COLOR SVG LOGOS ===== */
const clients = [
  {
    name: "Google",
    logo: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='60'><text x='10' y='42' font-size='32' font-weight='700'><tspan fill='%234285F4'>G</tspan><tspan fill='%23EA4335'>o</tspan><tspan fill='%23FBBC05'>o</tspan><tspan fill='%234285F4'>g</tspan><tspan fill='%2334A853'>l</tspan><tspan fill='%23EA4335'>e</tspan></text></svg>",
  },
  {
    name: "Microsoft",
    logo: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='60'><rect x='10' y='14' width='14' height='14' fill='%23F25022'/><rect x='28' y='14' width='14' height='14' fill='%237FBA00'/><rect x='10' y='32' width='14' height='14' fill='%2300A4EF'/><rect x='28' y='32' width='14' height='14' fill='%23FFB900'/><text x='52' y='38' font-size='22' font-weight='600' fill='%23111827'>Microsoft</text></svg>",
  },
  {
    name: "Amazon",
    logo: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='60'><text x='10' y='38' font-size='26' font-weight='700' fill='%23000000'>amazon</text><path d='M20 44 C50 60,110 60,140 44' stroke='%23FF9900' stroke-width='3' fill='none'/></svg>",
  },
  {
    name: "Meta",
    logo: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='60'><text x='10' y='38' font-size='28' font-weight='700' fill='%230A66FF'>Meta</text></svg>",
  },
  {
    name: "Adobe",
    logo: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='60'><rect x='10' y='10' width='40' height='40' fill='%23ED2224'/><text x='60' y='38' font-size='26' font-weight='700' fill='%23000000'>Adobe</text></svg>",
  },
];

export default function Client() {
  return (
    <section className="relative py-20 sm:py-24 bg-gradient-to-b from-slate-50 via-white to-slate-50 overflow-hidden">

      {/* soft glow */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.12),transparent_55%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* ===== HEADING ===== */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-xs font-semibold tracking-widest text-blue-600">
            OUR CLIENTS
          </span>

          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">
            Trusted by{" "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Global Brands
            </span>
          </h2>

          <p className="mt-3 max-w-xl mx-auto text-slate-600 text-sm sm:text-base">
            We partner with world-class brands and fast-growing companies.
          </p>
        </motion.div>

        {/* ===== LOGO MARQUEE ===== */}
        <div className="relative overflow-hidden">

          {/* fade edges */}
          <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-white to-transparent z-10" />

          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, duration: 28, ease: "linear" }}
            className="flex w-max gap-10"
          >
            {[...clients, ...clients].map((client, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.08, y: -4 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="
                  flex h-20 w-48 items-center justify-center
                  rounded-2xl
                  bg-white/80 backdrop-blur
                  border border-slate-200
                  shadow-sm hover:shadow-lg
                "
              >
                <Image
                  src={client.logo}
                  alt={client.name}
                  width={170}
                  height={60}
                  className="object-contain transition"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

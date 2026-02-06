"use client";

import { motion } from "framer-motion";

const services = [
  { title: "Search Engine Optimization", desc: "Organic growth & visibility", gradient: "from-cyan-500 to-blue-600" },
  { title: "Social Media Optimization", desc: "Brand engagement & reach", gradient: "from-fuchsia-600 to-purple-600" },
  { title: "Pay Per Click (PPC)", desc: "High-intent traffic & ROI", gradient: "from-orange-500 to-amber-500" },
  { title: "Web Development", desc: "Scalable & secure solutions", gradient: "from-yellow-500 to-orange-500" },
  { title: "Web Design", desc: "Conversion-focused UI/UX", gradient: "from-slate-700 to-slate-900" },
  { title: "Mobile App Development", desc: "iOS & Android engineering", gradient: "from-purple-600 to-indigo-600" },
];

const stats = [
  { value: "20+", label: "Years Experience" },
  { value: "250+", label: "Professionals" },
  { value: "1200+", label: "Apps Delivered" },
  { value: "100%", label: "Success Rate" },
  { value: "120+", label: "Countries Served" },
  { value: "100%", label: "Client Satisfaction" },
];

export default function Infotech() {
  return (
    <section className="relative bg-[#f8fafc] overflow-hidden">

      {/* subtle grid background */}
      <div
        className="
          absolute inset-0 -z-10
          [background-image:linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)]
          [background-size:28px_28px]
          [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,#000_55%,transparent_100%)]
        "
      />

      {/* ================= SERVICES ================= */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-14 sm:pt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {services.map((service, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="
                group relative overflow-hidden
                rounded-xl
                border border-slate-200
                bg-white
                p-4 sm:p-5
                shadow-sm
              "
            >
              <div
                className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-gradient-to-br ${service.gradient}`}
              />
              <div className="relative z-10">
                <h3 className="text-sm sm:text-base font-semibold text-slate-900 group-hover:text-white transition">
                  {service.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 group-hover:text-slate-100 transition">
                  {service.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* ================= MAIN CONTENT ================= */}
      <div className="relative z-10 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-3"
          >
            <span className="inline-block rounded-full bg-blue-100 px-4 py-1 text-xs font-semibold text-blue-700">
              About Web Brain Infotech
            </span>

            <h2 className="text-2xl sm:text-3xl xl:text-4xl font-extrabold text-slate-900 leading-tight">
              India’s{" "}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Tech-Leading
              </span>{" "}
              Software Company
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
              We design and build scalable digital products across web, mobile and
              cloud with a focus on performance and long-term growth.
            </p>
          </motion.div>

          {/* STATS */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-3 sm:gap-4"
          >
            {stats.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="
                  rounded-xl
                  bg-white
                  border border-slate-200
                  p-4 sm:p-5
                  shadow-sm
                "
              >
                <div className="text-lg sm:text-xl font-extrabold text-slate-900">
                  {item.value}
                </div>
                <div className="text-xs sm:text-sm text-slate-600 font-medium">
                  {item.label}
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}

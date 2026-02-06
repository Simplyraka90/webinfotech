"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const seoServices = [
  "Local SEO",
  "eCommerce SEO",
  "Mobile SEO",
  "Amazon SEO",
  "Link Building",
  "Content Writing",
  "Penalty Recovery",
  "Online Presence Analysis",
];

export default function About() {
  return (
    <section className="relative py-20 overflow-hidden bg-gradient-to-b from-white via-slate-50 to-blue-50">

      {/* background accents */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.10),transparent_45%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_bottom_right,rgba(99,102,241,0.12),transparent_45%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* ================= HEADING ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-14 max-w-3xl"
        >
          <span className="inline-block mb-3 rounded-full bg-blue-100 px-4 py-1.5 text-xs font-semibold tracking-wide text-blue-700">
            Organic Growth • Search Visibility
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Search Engine{" "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Optimization
            </span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            We help brands dominate search results through strategic SEO,
            content excellence and long-term authority building.
          </p>
        </motion.div>

        {/* ================= CONTENT GRID ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed"
          >
            <p>
              Google is the world’s most trusted search engine. Every query typed
              into Google, Bing or Yahoo leads users to SERPs — Search Engine
              Results Pages — where visibility defines success.
            </p>

            <p>
              Search Engine Optimization (SEO) is a cornerstone of digital
              marketing. It combines keyword strategy, content optimization and
              authoritative link building to improve rankings and organic reach.
            </p>

            <p>
              Our SEO services in India focus on sustainable growth — increasing
              visibility, traffic quality and conversions with measurable
              outcomes.
            </p>

            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              href="/contact"
              className="inline-flex rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-3 text-sm font-semibold text-white shadow-lg"
            >
              Talk To SEO Expert
            </motion.a>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-blue-600/25 to-indigo-600/25 blur-3xl" />
            <div className="relative overflow-hidden rounded-3xl border border-white/40 bg-white shadow-xl">
              <Image
                src="/1690.jpg"
                alt="SEO Services"
                width={700}
                height={500}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* ================= SERVICES GRID ================= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {seoServices.map((service, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 240 }}
                className="rounded-xl border border-slate-200 bg-white/80 p-5 backdrop-blur hover:shadow-lg"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white text-sm font-bold">
                  ✓
                </div>
                <p className="text-sm font-semibold text-slate-800 hover:text-blue-600 transition">
                  {service}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

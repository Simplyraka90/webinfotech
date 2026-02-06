"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

const testimonials = [
  {
    name: "Scott Cronk",
    role: "Founder, Baloon Distributors NYC",
    image: "/client1.jpg",
    review:
      "Before working with Web Brain InfoTech, I collaborated with companies in Singapore for over three years. After limited progress, I searched for the best SEO company in India — and Web Brain InfoTech proved to be the right long-term partner.",
  },
  {
    name: "Emily Watson",
    role: "Marketing Head, E-Commerce Brand",
    image: "/client2.jpg",
    review:
      "The team delivered clear results through SEO and PPC. Communication was transparent, execution was professional, and performance improved steadily month after month.",
  },
  {
    name: "Rahul Mehta",
    role: "CEO, SaaS Startup",
    image: "/client3.jpg",
    review:
      "Web Brain InfoTech helped us scale with a structured approach. Their technical and marketing understanding makes them a reliable growth partner for serious businesses.",
  },
];

export default function Testimonial() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setIndex((prev) => (prev + 1) % testimonials.length),
      7000
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-950 to-black py-20 text-white">

      {/* subtle background glow */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_left,rgba(59,130,246,0.18),transparent_45%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

        {/* ================= LEFT CONTENT ================= */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <span className="text-xs tracking-widest uppercase text-blue-400 font-semibold">
            Clients
          </span>

          <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight">
            Our Clients <br />
            <span className="text-slate-100">Reviews & Testimonials</span>
          </h2>

          <div className="h-[3px] w-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full" />

          <p className="max-w-xl text-slate-300 text-sm sm:text-base leading-relaxed">
            If you need any industrial solution, we are available for you.
            Web Brain InfoTech is a privately owned venture founded by two
            entrepreneurs and headquartered in New Delhi (NCR), India.
            We deliver complete web solutions with a strong focus on SEO.
          </p>

          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            href="/contact"
            className="inline-flex items-center justify-center rounded-full
              bg-gradient-to-r from-blue-600 to-indigo-600
              px-8 py-3 font-semibold text-white
              shadow-lg hover:shadow-blue-500/30 transition"
          >
            Contact Us
          </motion.a>
        </motion.div>

        {/* ================= RIGHT TESTIMONIAL CARD ================= */}
        <div className="relative">
          <div className="relative rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 sm:p-10 shadow-2xl">

            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <p className="text-sm sm:text-base xl:text-lg leading-relaxed text-slate-200">
                  “ {testimonials[index].review} ”
                </p>

                <div className="flex items-center gap-4">
                  <Image
                    src={testimonials[index].image}
                    alt={testimonials[index].name}
                    width={56}
                    height={56}
                    className="rounded-full object-cover border border-white/20"
                  />
                  <div>
                    <h4 className="font-semibold text-white">
                      {testimonials[index].name}
                    </h4>
                    <p className="text-xs text-slate-400">
                      {testimonials[index].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* dots */}
            <div className="mt-6 flex justify-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`h-2.5 w-2.5 rounded-full transition ${
                    index === i
                      ? "bg-blue-500 scale-110"
                      : "bg-white/30 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

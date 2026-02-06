"use client";

import HeroLead from "./component/herolead";
import About from "./component/about";
import Infotech from "./component/infotech";
import Client from "./component/client";
import Testimonial from "./component/testiminal";
import ScheduleCall from "./component/schedule";
import Footer from "./component/Footer";

export default function Home() {
  return (
    <main className="overflow-hidden">

      {/* ================= HERO ================= */}
      <HeroLead />

      {/* ================= ABOUT / SEO ================= */}
      <About />

      {/* ================= SERVICES + STATS ================= */}
      <Infotech />

      {/* ================= CLIENT LOGOS ================= */}
      <Client />

      {/* ================= TESTIMONIALS ================= */}
      <Testimonial />

      {/* ================= SCHEDULE A CALL ================= */}
      <ScheduleCall />

      {/* ================= FOOTER ================= */}
      <Footer />

    </main>
  );
}

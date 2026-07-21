"use client";

import { motion } from "motion/react";



const STEPS = [
  { number: "01", title: "Talking Product Ads", desc: "Give your product a voice that sells.", icon: <img src="/media/icon4.png" alt="UGC" loading="lazy" className="w-24 h-24 object-contain" /> },
  { number: "02", title: "AI-Generated Characters", desc: "High-end digital humans for your brand.", icon: <img src="/media/icon3.png" alt="UGC" loading="lazy" className="w-24 h-24 object-contain" /> },
  { number: "03", title: "Animation & Storytelling", desc: "Turn features into compelling stories.", icon: <img src="/media/icon2.png" alt="UGC" loading="lazy" className="w-24 h-24 object-contain" /> },
  { number: "04", title: "UGC-Style Creatives", desc: "Raw, authentic content that converts fast.", icon: <img src="/media/icon1.png" alt="UGC" loading="lazy" className="w-24 h-24 object-contain" /> }
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function AIExperience() {
  return (
    <section id="ai-experience" className="relative overflow-hidden min-h-screen">
      {/* Background gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at 50% 20%, rgba(3,251,128,0.15) 0%, #000000 45%, #000000 100%)",
        }}
      />

      {/* Grid overlay */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.06]">
        <defs>
          <pattern id="aiExpGrid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#03fb80" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#aiExpGrid)" />
      </svg>

      {/* Glow orbs - subtle, not distracting */}
      <div
        className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(3,251,128,0.12) 0%, transparent 70%)",
          transform: "translate(25%,-25%)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-[280px] h-[280px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(3,251,128,0.08) 0%, transparent 70%)",
          transform: "translate(-30%,30%)",
        }}
      />

      <div className="relative z-10 px-8 md:px-20 py-16 max-w-6xl mx-auto w-full">
        <div className="flex-1">
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-xs tracking-widest uppercase text-violet-400 mb-5 flex items-center gap-2"
          >
          </motion.p>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-heading font-bold text-white leading-tight mb-10"
          >
            Unlimited Styles.{" "}
            <br></br>
            <span style={{ color: "#03fb80" }}>
              One Goal: Conversions.
            </span>
          </motion.h1>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
            style={{ transformOrigin: "left" }}
            className="h-px bg-gradient-to-r from-[#03fb80] via-[#03fb80] to-transparent mt-6 mb-10 w-full"
          />

          {/* Steps */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {STEPS.map((step, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="relative flex flex-col items-center text-center gap-3 p-6 rounded-2xl group h-full"
                style={{
                  background: "linear-gradient(145deg, rgba(3,251,128,0.06) 0%, rgba(3,251,128,0.02) 100%)",
                  border: "1px solid rgba(3,251,128,0.15)",
                  backdropFilter: "blur(8px)",
                }}
              >
                <div className="w-full flex justify-center mb-2 opacity-70 group-hover:opacity-100 transition-all duration-300">
                  {step.icon}
                </div>
                <span
                  className="text-2xl font-heading font-bold"
                  style={{
                    color: "#03fb80",
                  }}
                >
                  {step.number}
                </span>
                <p className="text-white font-body font-bold text-xl leading-snug">{step.title}</p>
                <div className="h-px w-16 bg-[#03fb80]/30 my-2" />
                <p className="text-white/70 text-base leading-relaxed font-body">{step.desc}</p>
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300"
                  style={{
                    background: "radial-gradient(circle at 50% 0%, rgba(3,251,128,0.08) 0%, transparent 70%)",
                  }}
                />
              </motion.div>
            ))}
          </motion.div>

          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-10 flex items-center gap-3"
          >
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#03fb80]/30 to-transparent" />
            <p className="text-center text-white/80 text-lg leading-relaxed px-4 font-body">
              <span className="text-white font-body font-semibold text-xl">All optimized to drive results.</span> Not just content.
            </p>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#03fb80]/30 to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

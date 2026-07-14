"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Camera, Calendar, Award, ShieldCheck, Zap, ArrowRight, Quote, Star } from "lucide-react";
import Transition from "@/components/Transition";
import InstagramFeed from "@/components/InstagramFeed";

const WHY_CHOOSE_US = [
  {
    icon: Award,
    title: "Cinematic Artistry",
    desc: "Every frame is directed, composed, and edited to feel like a high-fashion editorial or classic cinema.",
  },
  {
    icon: ShieldCheck,
    title: "Bespoke Luxury Experience",
    desc: "From initial styling consultations to custom Italian leather albums, we craft an elite end-to-end journey.",
  },
  {
    icon: Zap,
    title: "Mastery of Light & Form",
    desc: "We combine ambient light with sophisticated flash sculpting to create breathtaking depth and glow in any environment.",
  },
];

const TESTIMONIALS = [
  {
    name: "Eleanor & Sterling Vance",
    role: "Destination Wedding in Amalfi",
    text: "Promises Foto Studio didn't just document our wedding; they turned our story into a cinematic masterpiece. The details, the gold lighting, the sheer emotion captured in their lenses was absolute magic.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop",
  },
  {
    name: "Arthur Pendelton",
    role: "CEO, Pendelton Luxury Group",
    text: "For our brand's global campaign, Promises delivered images that looked like they belonged in Vogue. Their attention to detail, lighting setup, and professional direction was top tier.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop",
  },
  {
    name: "Sophia & Ryan K.",
    role: "Pre-Wedding Shoot in Paris",
    text: "We were so nervous before the shoot, but the team guided us so gracefully. The final photos are beyond our dreams. Their use of natural light and composition is unmatched.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop",
  },
];

const FEATURED_WORK = [
  {
    url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800&auto=format&fit=crop",
    title: "The Eternal Kiss",
    category: "Weddings",
    span: "md:col-span-2",
  },
  {
    url: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?q=80&w=800&auto=format&fit=crop",
    title: "Vogue Elegance",
    category: "Fashion",
    span: "md:col-span-1",
  },
  {
    url: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=800&auto=format&fit=crop",
    title: "Misty Horizon",
    category: "Pre Wedding",
    span: "md:col-span-1",
  },
  {
    url: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop",
    title: "Golden Hour Glow",
    category: "Weddings",
    span: "md:col-span-2",
  },
];

export default function Home() {
  return (
    <Transition>
      {/* 1. Cinematic Hero Section */}
      <section className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center overflow-hidden bg-black py-20">
        {/* Parallax Background Image */}
        <div className="absolute inset-0 z-0 opacity-45 scale-105">
          <Image
            src="https://images.unsplash.com/photo-1519225495810-7512c696505a?q=80&w=1920&auto=format&fit=crop"
            alt="Luxury Wedding Couple Background"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B] via-transparent to-[#0B0B0B]/40" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center flex flex-col items-center">
          <motion.span
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-gold-500 text-xs md:text-sm tracking-[0.3em] uppercase mb-6"
          >
            Promises Foto Studio
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-serif text-4xl md:text-7xl lg:text-8xl tracking-wider leading-[1.1] mb-8 font-light text-white"
          >
            Capturing Promises,<br />
            <span className="italic font-light text-gold-200">Delivering Memories.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="max-w-2xl text-sm md:text-lg text-luxury-gray-300 font-light leading-relaxed tracking-wide mb-12"
          >
            Premium, high-end wedding and commercial photography crafted for discerning couples and brands. We turn moments into immortal art.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-col sm:flex-row items-center gap-6"
          >
            <Link
              href="/portfolio"
              className="px-8 py-4 bg-white text-[#0B0B0B] text-xs tracking-widest uppercase font-medium hover:bg-gold-500 hover:text-black transition-all duration-300 flex items-center gap-2 group w-full sm:w-auto justify-center"
            >
              <Camera className="w-4 h-4" />
              View Portfolio
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 border border-gold-500/40 text-white text-xs tracking-widest uppercase font-medium hover:bg-gold-500 hover:text-black hover:border-gold-500 transition-all duration-500 flex items-center gap-2 group w-full sm:w-auto justify-center"
            >
              <Calendar className="w-4 h-4 text-gold-500 group-hover:text-black" />
              Book a Session
            </Link>
          </motion.div>
        </div>

        {/* Scroll down indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-luxury-gray-500 text-xs tracking-widest uppercase">
          <span className="animate-bounce">↓</span>
        </div>
      </section>

      {/* 2. Featured Work Section */}
      <section className="py-32 bg-[#0B0B0B] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-20 gap-6">
            <div>
              <span className="text-gold-500 text-xs uppercase tracking-widest block mb-4">Curated Collection</span>
              <h2 className="font-serif text-3xl md:text-5xl text-white tracking-wider font-light">Featured Portfolios</h2>
            </div>
            <Link
              href="/portfolio"
              className="group text-sm text-gold-500 hover:text-white transition-colors duration-300 flex items-center gap-2 uppercase tracking-widest"
            >
              Explore Full Gallery
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURED_WORK.map((work, idx) => (
              <motion.div
                key={work.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`relative aspect-[4/3] md:aspect-auto md:h-[450px] overflow-hidden group border border-white/5 ${work.span}`}
              >
                <Image
                  src={work.url}
                  alt={work.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-end p-8">
                  <span className="text-gold-500 text-xs uppercase tracking-widest mb-2 font-medium">
                    {work.category}
                  </span>
                  <h3 className="font-serif text-xl md:text-2xl text-white tracking-wider font-light">
                    {work.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Why Choose Us Section */}
      <section className="py-32 bg-[#070707] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-24">
            <span className="text-gold-500 text-xs uppercase tracking-widest block mb-4">The Promise Standard</span>
            <h2 className="font-serif text-3xl md:text-5xl text-white tracking-wider font-light">Why Promises Foto Studio</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {WHY_CHOOSE_US.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15, duration: 0.6 }}
                  className="glass-panel p-8 text-center flex flex-col items-center border border-white/5 group hover:border-gold-500/25 transition-colors duration-500"
                >
                  <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-gold-500 group-hover:bg-gold-500 group-hover:text-black transition-all duration-500">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-xl text-white tracking-wider mb-4 font-light">{item.title}</h3>
                  <p className="text-sm text-luxury-gray-400 font-light leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Testimonials Section */}
      <section className="py-32 bg-[#0B0B0B] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-24">
            <span className="text-gold-500 text-xs uppercase tracking-widest block mb-4">Client Love</span>
            <h2 className="font-serif text-3xl md:text-5xl text-white tracking-wider font-light">Reflections From Our Couples</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, idx) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="glass-panel p-8 flex flex-col justify-between border border-white/5 relative"
              >
                <Quote className="absolute top-6 right-8 w-12 h-12 text-white/5 pointer-events-none" />
                <div>
                  <div className="flex items-center gap-1 text-gold-500 mb-6">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-luxury-gray-300 font-light leading-relaxed mb-8 italic">
                    "{t.text}"
                  </p>
                </div>
                <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border border-gold-500/20">
                    <Image
                      src={t.avatar}
                      alt={t.name}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                  <div>
                    <h4 className="font-serif text-white tracking-wide text-sm font-medium">{t.name}</h4>
                    <span className="text-xs text-gold-500 font-light">{t.role}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Instagram Preview */}
      <InstagramFeed />
    </Transition>
  );
}

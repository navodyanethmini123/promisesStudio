"use client";

import React from "react";
import Image from "next/image";
import { motion as dMotion } from "framer-motion";
import { Camera, Shield, Eye, Flame, Award, Heart, CheckCircle2 } from "lucide-react";
import Transition from "@/components/Transition";

const VALUES = [
  {
    icon: Eye,
    title: "Cinematic Vision",
    desc: "We look beyond standard framing. We construct light, angles, and moments to tell a profound visual tale.",
  },
  {
    icon: Shield,
    title: "Uncompromising Quality",
    desc: "From the dual-backup memory writing systems on set to high-end canvas print albums, we prioritize precision.",
  },
  {
    icon: Flame,
    title: "Warm Connection",
    desc: "We put you at total ease. Relax, laugh, and let your genuine self shine while we coordinate the rest.",
  },
];

const TIMELINE = [
  {
    year: "2016",
    title: "The Beginning",
    desc: "David Mercer founded Promises in Colombo, starting with small pre-wedding sessions.",
  },
  {
    year: "2019",
    title: "Going Global",
    desc: "Expanded to destination weddings in Maldives and Italy, winning our first international awards.",
  },
  {
    year: "2022",
    title: "Cinematic Revolution",
    desc: "Introduced dedicated 4K cinematic wedding film crews and drone choreography.",
  },
  {
    year: "2026",
    title: "A Decade of Promises",
    desc: "Now established as Sri Lanka's leading luxury wedding photography studio, documenting 500+ couples.",
  },
];

const TEAM = [
  {
    name: "David Mercer",
    role: "Founder & Lead Photographer",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Sarah Stone",
    role: "Artistic Director & Stylist",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Marcus Vance",
    role: "Chief Cinematographer",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
  },
];

const GEARS = [
  { category: "Cameras", items: ["Sony FX3 Cinema Line", "Sony A1 (50MP Raw)", "Hasselblad X2D 100C"] },
  { category: "Lenses", items: ["Sony FE 50mm f/1.2 GM", "Sony FE 85mm f/1.4 GM II", "Sony FE 24-70mm f/2.8 GM II"] },
  { category: "Lighting", items: ["Profoto B10X Plus (Studio strobe)", "Godox AD600Pro setups", "Aputure 600d Pro continuous light"] },
  { category: "Drones & Stabilizers", items: ["DJI Inspire 3 (8K Cinema)", "DJI Mavic 3 Pro Cine", "DJI Ronin RS4 Pro"] },
];

export default function About() {
  return (
    <Transition>
      <div className="bg-[#0B0B0B] min-h-screen py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-24">
            <span className="text-gold-500 text-xs uppercase tracking-widest block mb-4">
              Our Story
            </span>
            <h1 className="font-serif text-4xl md:text-6xl text-white tracking-wider font-light mb-6">
              Behind The Lens
            </h1>
            <p className="max-w-xl mx-auto text-sm text-luxury-gray-400 font-light leading-relaxed">
              Discover the philosophy, the team, and the absolute devotion to fine art that defines Promises Foto Studio.
            </p>
          </div>

          {/* 1. Studio Story Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
            <dMotion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/3] md:aspect-[3/2] lg:aspect-square overflow-hidden border border-white/5"
            >
              <Image
                src="https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?q=80&w=800&auto=format&fit=crop"
                alt="Studio setup camera"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </dMotion.div>

            <dMotion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex flex-col gap-6"
            >
              <span className="text-gold-500 text-xs uppercase tracking-widest">Est. 2016</span>
              <h2 className="font-serif text-3xl md:text-4xl text-white tracking-wider font-light">
                Crafting Legacies of Love
              </h2>
              <p className="text-sm text-luxury-gray-300 font-light leading-relaxed">
                At Promises Foto Studio, we believe photography is not merely a recording of events—it is a visual legacy. Founded by David Mercer, our goal has always been to elevate wedding photography into the realm of fine art. We compose frames that carry weight, emotion, and cinematic atmosphere.
              </p>
              <p className="text-sm text-luxury-gray-400 font-light leading-relaxed">
                We work closely with our clients, designing customized shoot itineraries, choosing scenic locations, and styling sets to construct unique narratives. When you look back at your gallery decades from now, we want you to feel the wind, hear the whispers, and relive the promises made.
              </p>
              <div className="grid grid-cols-2 gap-6 mt-4">
                <div className="flex items-center gap-2 text-white">
                  <CheckCircle2 className="w-5 h-5 text-gold-500" />
                  <span className="text-sm tracking-wider font-light">Fine Art Albums</span>
                </div>
                <div className="flex items-center gap-2 text-white">
                  <CheckCircle2 className="w-5 h-5 text-gold-500" />
                  <span className="text-sm tracking-wider font-light">Global Destination</span>
                </div>
              </div>
            </dMotion.div>
          </div>

          {/* 2. Studio Values */}
          <section className="mb-32 py-20 border-y border-white/5">
            <div className="text-center mb-16">
              <h3 className="font-serif text-2xl md:text-3xl text-white tracking-wider font-light">Our Foundations</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {VALUES.map((val, idx) => {
                const Icon = val.icon;
                return (
                  <dMotion.div
                    key={val.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1, duration: 0.6 }}
                    className="flex flex-col items-center text-center p-6"
                  >
                    <div className="w-12 h-12 rounded-full border border-gold-500/20 bg-white/5 flex items-center justify-center text-gold-500 mb-6">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="font-serif text-lg text-white tracking-wider mb-3 font-light">{val.title}</h4>
                    <p className="text-xs text-luxury-gray-400 font-light leading-relaxed">{val.desc}</p>
                  </dMotion.div>
                );
              })}
            </div>
          </section>

          {/* 3. The Team */}
          <section className="mb-32">
            <div className="text-center mb-16">
              <span className="text-gold-500 text-xs uppercase tracking-widest block mb-4">Artists & Visionaries</span>
              <h3 className="font-serif text-3xl md:text-4xl text-white tracking-wider font-light">The Creative Council</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {TEAM.map((t, idx) => (
                <dMotion.div
                  key={t.name}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.6 }}
                  className="group relative flex flex-col border border-white/5 bg-[#070707] overflow-hidden"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden">
                    <Image
                      src={t.img}
                      alt={t.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 text-center">
                    <h4 className="font-serif text-lg text-white tracking-wider font-light">{t.name}</h4>
                    <span className="text-xs text-gold-500 font-light tracking-widest uppercase">{t.role}</span>
                  </div>
                </dMotion.div>
              ))}
            </div>
          </section>

          {/* 4. Timeline */}
          <section className="mb-32 py-20 bg-[#070707] border-y border-white/5">
            <div className="text-center mb-20">
              <span className="text-gold-500 text-xs uppercase tracking-widest block mb-4">Our History</span>
              <h3 className="font-serif text-3xl md:text-4xl text-white tracking-wider font-light">Timeline of Milestones</h3>
            </div>

            <div className="relative max-w-4xl mx-auto px-4">
              <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1px] bg-gold-500/20 hidden md:block" />
              <div className="flex flex-col gap-12">
                {TIMELINE.map((time, idx) => {
                  const isLeft = idx % 2 === 0;
                  return (
                    <dMotion.div
                      key={time.year}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6 }}
                      className={`flex flex-col md:flex-row items-center gap-8 relative ${
                        isLeft ? "md:flex-row" : "md:flex-row-reverse"
                      }`}
                    >
                      {/* Timeline dot */}
                      <div className="absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-gold-500 border border-[#0B0B0B] z-10 hidden md:block" />
                      
                      {/* Content panel */}
                      <div className={`w-full md:w-1/2 ${isLeft ? "md:text-right" : "md:text-left"}`}>
                        <span className="text-gold-500 font-serif text-2xl tracking-widest font-light block mb-2">
                          {time.year}
                        </span>
                        <h4 className="font-serif text-lg text-white tracking-wider mb-2 font-medium">
                          {time.title}
                        </h4>
                        <p className="text-xs text-luxury-gray-400 font-light leading-relaxed">
                          {time.desc}
                        </p>
                      </div>
                      <div className="w-0 md:w-1/2" />
                    </dMotion.div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 5. Equipment / Gear Section */}
          <section className="mb-8">
            <div className="text-center mb-16">
              <span className="text-gold-500 text-xs uppercase tracking-widest block mb-4">Precision Craft</span>
              <h3 className="font-serif text-3xl md:text-4xl text-white tracking-wider font-light">Equipment & Craft</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {GEARS.map((gear, idx) => (
                <dMotion.div
                  key={gear.category}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className="glass-panel p-6 border border-white/5"
                >
                  <h4 className="font-serif text-gold-500 tracking-wider text-sm uppercase mb-4 pb-2 border-b border-white/5 font-medium">
                    {gear.category}
                  </h4>
                  <ul className="flex flex-col gap-3">
                    {gear.items.map((item, index) => (
                      <li key={index} className="flex items-center gap-2 text-xs text-luxury-gray-300 font-light">
                        <Camera className="w-3.5 h-3.5 text-gold-500/50 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </dMotion.div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </Transition>
  );
}

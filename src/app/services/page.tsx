"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Calendar, ArrowUpRight } from "lucide-react";
import Transition from "@/components/Transition";

const SERVICES = [
  {
    title: "Wedding Photography",
    desc: "Luxury editorial documentation of your wedding day. Fine-art portraits, raw moments, and exquisite detailing.",
    img: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop",
    price: "$1,800",
    features: [
      "David Mercer as lead photographer",
      "Full-day coverage (up to 10 hours)",
      "500+ fully retouched high-res images",
      "Private online delivery gallery",
    ],
  },
  {
    title: "Wedding Cinematography",
    desc: "Bespoke cinematic wedding films. Multi-angle 4K tracking, master sound capture, and cinematic editorial color grades.",
    img: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=800&auto=format&fit=crop",
    price: "$2,200",
    features: [
      "2 Cinematic videographers",
      "Full-day coverage with audio setup",
      "3-4 Minute cinematic trailer film",
      "20-30 Minute feature-length documentary",
    ],
  },
  {
    title: "Pre Wedding Shoot",
    desc: "Fine art romantic portraitures at breathtaking scenic locations. Styling guide and location scouting included.",
    img: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=800&auto=format&fit=crop",
    price: "$850",
    features: [
      "4-Hour session at selected location",
      "2 Distinct styled concepts/outfits",
      "80+ Fully polished art images",
      "Includes print-ready files",
    ],
  },
  {
    title: "Drone Coverage",
    desc: "Dramatic 4K aerial drone coverage of destination weddings, architecture, and scenery.",
    img: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=800&auto=format&fit=crop",
    price: "$500",
    features: [
      "Licensed DJI drone choreography pilot",
      "Aerial cinematic wedding track shots",
      "High-res aerial landscapes",
      "4K Raw video delivery",
    ],
  },
  {
    title: "Birthday Shoot",
    desc: "Premium, vibrant event documentation for milestone birthdays, luxury banquets, and parties.",
    img: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=800&auto=format&fit=crop",
    price: "$600",
    features: [
      "4 Hours of high-end event coverage",
      "Candid shots & formal guest frames",
      "150+ Retouched digital frames",
      "Fast 7-day gallery delivery",
    ],
  },
  {
    title: "Baby Shoot",
    desc: "Graceful, sleepy baby portraits using delicate setups, soft fabrics, and warm studio lighting.",
    img: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=800&auto=format&fit=crop",
    price: "$700",
    features: [
      "Safe, heated studio session",
      "Wide choice of luxury props/swaddles",
      "Posed newborn & family frames",
      "50+ Artfully polished frames",
    ],
  },
  {
    title: "Corporate Events",
    desc: "Elite corporate portraits, conferences, product showcases, and executive keynotes coverage.",
    img: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=800&auto=format&fit=crop",
    price: "$950",
    features: [
      "High-speed event candid captures",
      "Executive portrait backdrop station",
      "Digital files optimization",
      "Same-day social media preview cuts",
    ],
  },
  {
    title: "Fine Art Albums",
    desc: "Heirloom handcrafted photo albums, custom bound in premium Italian leathers and archival papers.",
    img: "https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=800&auto=format&fit=crop",
    price: "$450",
    features: [
      "Custom flat-lay binding",
      "Italian matte art papers",
      "Leather/Linen presentation box",
      "Lifetime material binding warranty",
    ],
  },
  {
    title: "Live Streaming",
    desc: "Broadcast-grade multi-cam live streaming of ceremonies with dedicated high-speed server links.",
    img: "https://images.unsplash.com/photo-1533750516457-a7f992034fec?q=80&w=800&auto=format&fit=crop",
    price: "$900",
    features: [
      "3 Broadcast camera switch angles",
      "High-fidelity direct audio injection",
      "Custom web viewer landing page",
      "Full digital recording backup",
    ],
  },
];

export default function Services() {
  const formatWhatsAppLink = (serviceTitle: string) => {
    const encodedText = encodeURIComponent(
      `Hello! I would like to book a session for ${serviceTitle} with Promises Foto Studio.`
    );
    return `https://wa.me/94771234567?text=${encodedText}`;
  };

  return (
    <Transition>
      <div className="bg-[#0B0B0B] min-h-screen py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-24">
            <span className="text-gold-500 text-xs uppercase tracking-widest block mb-4">
              Our Craft
            </span>
            <h1 className="font-serif text-4xl md:text-6xl text-white tracking-wider font-light mb-6">
              Services & Commissions
            </h1>
            <p className="max-w-xl mx-auto text-sm text-luxury-gray-400 font-light leading-relaxed">
              Explore our range of premium photography and cinematography packages, each tailored with attention to luxury, composition, and print output.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, idx) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05, duration: 0.6 }}
                className="glass-panel border border-white/5 bg-[#070707] flex flex-col justify-between group hover:border-gold-500/25 transition-all duration-500"
              >
                {/* Card Image */}
                <div>
                  <div className="relative aspect-[3/2] w-full overflow-hidden">
                    <Image
                      src={service.img}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 right-4 bg-[#0B0B0B]/85 backdrop-blur-md border border-gold-500/10 px-3 py-1.5 text-xs text-gold-500 tracking-wider">
                      Starting {service.price}
                    </div>
                  </div>

                  {/* Info block */}
                  <div className="p-6 md:p-8">
                    <h3 className="font-serif text-xl text-white tracking-wider font-light mb-3">
                      {service.title}
                    </h3>
                    <p className="text-xs text-luxury-gray-400 font-light leading-relaxed mb-6">
                      {service.desc}
                    </p>

                    {/* Features checklist */}
                    <ul className="flex flex-col gap-3">
                      {service.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-xs text-luxury-gray-300 font-light">
                          <Check className="w-4 h-4 text-gold-500 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Call to Actions */}
                <div className="p-6 md:p-8 pt-0 mt-auto">
                  <a
                    href={formatWhatsAppLink(service.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 border border-gold-500/30 hover:border-gold-500 bg-transparent hover:bg-gold-500 text-gold-500 hover:text-black text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-2 transition-all duration-500 cursor-pointer"
                  >
                    <span>Inquire via WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Quick Consultation Ribbon */}
          <div className="mt-24 glass-panel border border-gold-500/10 p-12 text-center max-w-4xl mx-auto flex flex-col items-center gap-6">
            <Calendar className="w-8 h-8 text-gold-500" />
            <h3 className="font-serif text-2xl text-white tracking-wider font-light">Need a Custom Commission?</h3>
            <p className="text-sm text-luxury-gray-300 font-light max-w-xl leading-relaxed">
              We frequently travel for destination events. If you require tailored scheduling, custom lighting configurations, or a multi-day package, let us design a bespoke itinerary.
            </p>
            <Link
              href="/contact"
              className="px-8 py-3.5 bg-gold-500 hover:bg-white text-[#0B0B0B] hover:text-black font-semibold text-xs tracking-widest uppercase transition-colors duration-300"
            >
              Get Custom Quote
            </Link>
          </div>
        </div>
      </div>
    </Transition>
  );
}

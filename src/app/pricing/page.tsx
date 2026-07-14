"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Info, ShieldCheck } from "lucide-react";
import Transition from "@/components/Transition";

const PACKAGES = [
  {
    name: "Silver Package",
    tagline: "Essential Elegance",
    price: "$1,800",
    description: "Ideal for intimate ceremonies, vow renewals, and micro-weddings.",
    features: [
      "6 Hours of coverage",
      "Lead photographer (David Mercer)",
      "300+ Digital high-res images",
      "Online delivery gallery (3-year storage)",
      "High-speed preview files (within 72h)",
      "Personalized print rights",
    ],
    popular: false,
    cta: "Select Silver",
  },
  {
    name: "Gold Package",
    tagline: "Cinematic Signature",
    price: "$3,200",
    description: "Our signature wedding package covering all core milestones with photography and videography.",
    features: [
      "10 Hours of full-day coverage",
      "Lead photographer + Second shooter",
      "500+ Digital high-res images",
      "3-4 Minute cinematic trailer film",
      "Online delivery gallery (Lifetime storage)",
      "12\" x 12\" hand-bound leather album",
      "Pre-wedding shoot discount (-20%)",
    ],
    popular: true,
    cta: "Select Gold",
  },
  {
    name: "Platinum Package",
    tagline: "Bespoke Masterpiece",
    price: "$5,500",
    description: "The ultimate luxury documentation. Complete drone coverage, multiple shooters, and heirloom albums.",
    features: [
      "Unlimited wedding day coverage",
      "Lead photographer + 2 Second shooters",
      "Chief cinematographer + Assistant",
      "800+ Digital high-res images",
      "8-10 Minute cinematic documentary film",
      "Drone aerial choreography shots",
      "Complimentary Pre-Wedding shoot (4 Hours)",
      "Two parent albums + One main leather album",
    ],
    popular: false,
    cta: "Select Platinum",
  },
];

export default function Pricing() {
  const formatWhatsAppLink = (packageName: string) => {
    const encodedText = encodeURIComponent(
      `Hello Promises Foto Studio! I am interested in booking your ${packageName}.`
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
              Investments
            </span>
            <h1 className="font-serif text-4xl md:text-6xl text-white tracking-wider font-light mb-6">
              Pricing & Packages
            </h1>
            <p className="max-w-xl mx-auto text-sm text-luxury-gray-400 font-light leading-relaxed">
              Transparent, premium wedding investments designed with heirloom-quality deliverables, expert color correction, and artistic direction.
            </p>
          </div>

          {/* Pricing Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-24">
            {PACKAGES.map((pkg, idx) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className={`glass-panel flex flex-col justify-between p-8 md:p-10 border relative ${
                  pkg.popular
                    ? "border-gold-500 bg-gold-950/5 shadow-[0_0_40px_rgba(214,175,55,0.05)] scale-100 lg:scale-[1.03]"
                    : "border-white/5 bg-[#070707]"
                }`}
              >
                {pkg.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold-500 text-[#0B0B0B] text-[10px] tracking-widest font-semibold uppercase px-4 py-1">
                    Most Popular
                  </div>
                )}

                {/* Package Head */}
                <div>
                  <span className="text-gold-500 text-xs uppercase tracking-widest block mb-2 font-medium">
                    {pkg.tagline}
                  </span>
                  <h3 className="font-serif text-2xl text-white tracking-wider font-light mb-6">
                    {pkg.name}
                  </h3>
                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="font-serif text-4xl md:text-5xl text-white font-light">{pkg.price}</span>
                    <span className="text-xs text-luxury-gray-400 uppercase tracking-widest">USD</span>
                  </div>
                  <p className="text-xs text-luxury-gray-400 font-light leading-relaxed mb-8 border-b border-white/5 pb-6">
                    {pkg.description}
                  </p>

                  {/* Features List */}
                  <ul className="flex flex-col gap-4 mb-8">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3 text-xs text-luxury-gray-300 font-light">
                        <Check className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Call to action */}
                <a
                  href={formatWhatsAppLink(pkg.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-4 text-xs font-semibold uppercase tracking-widest flex items-center justify-center transition-all duration-500 cursor-pointer ${
                    pkg.popular
                      ? "bg-gold-500 text-black hover:bg-white hover:text-black"
                      : "border border-white/10 hover:border-gold-500 text-white hover:bg-gold-500 hover:text-black"
                  }`}
                >
                  {pkg.cta}
                </a>
              </motion.div>
            ))}
          </div>

          {/* Add-ons / Custom Terms */}
          <div className="glass-panel border border-white/5 p-8 md:p-12 max-w-4xl mx-auto">
            <h3 className="font-serif text-xl text-white tracking-wider font-light mb-6 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-gold-500" />
              <span>Investment Safeguards & Customizations</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs font-light text-luxury-gray-400 leading-relaxed">
              <div className="flex flex-col gap-2">
                <span className="text-white font-medium">Bespoke Quotations</span>
                <p>Don't see exactly what you need? We create fully bespoke quotes for destination events, multiple dates, or single-shoot packages. Feel free to contact our studio manager directly.</p>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-white font-medium">Deposit & Bookings</span>
                <p>We require a 30% non-refundable deposit to secure dates, with the balance due 14 days before the event. Travel fees apply for locations outside our Colombo studio scope.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  );
}

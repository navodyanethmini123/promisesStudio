"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { MapPin, Phone, Mail, Send, CheckCircle2, ChevronDown, Camera } from "lucide-react";
import Transition from "@/components/Transition";
import Accordion from "@/components/ui/Accordion";

const FAQ_ITEMS = [
  {
    question: "How far in advance should we book our session?",
    answer: "For luxury weddings, we recommend booking 8 to 12 months in advance to guarantee date availability. For portraits, fashion editorial, and maternity shoots, 4 to 6 weeks is usually sufficient.",
  },
  {
    question: "Do you travel for destination photoshoots?",
    answer: "Absolutely. We are fully equipped for international travel. We've shot destination weddings and fashion campaigns in Paris, Amalfi Coast, Bali, and the Maldives. Travel and accommodation fees apply.",
  },
  {
    question: "When and how will we receive our photos?",
    answer: "A digital preview gallery is sent within 72 hours of your session. The fully polished, high-resolution final collection is delivered via our secure online gallery in 6 to 8 weeks. Physical albums take 4 weeks post-selection.",
  },
  {
    question: "What is your photography and lighting style?",
    answer: "Our style is modern, luxury, and cinematic. We combine rich fine art compositions with editorial flash setups, emphasizing emotional authenticity and crisp details to make your memories look like movie stills.",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    eventType: "",
    eventDate: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required.";
    else if (formData.name.trim().length < 3) newErrors.name = "Name must be at least 3 characters.";

    if (!formData.phone.trim()) newErrors.phone = "Phone number is required.";
    else if (!/^\+?[0-9\s-]{8,15}$/.test(formData.phone.trim())) newErrors.phone = "Enter a valid phone number.";

    if (!formData.email.trim()) newErrors.email = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(formData.email.trim())) newErrors.email = "Enter a valid email address.";

    if (!formData.eventType) newErrors.eventType = "Select an event type.";
    if (!formData.eventDate) newErrors.eventDate = "Select an event date.";
    if (!formData.message.trim()) newErrors.message = "Message is required.";
    else if (formData.message.trim().length < 10) newErrors.message = "Message must be at least 10 characters.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      
      // Fire confetti celebration!
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#D4AF37", "#FFFFFF", "#F3E5AB"],
      });

      // Reset form
      setFormData({
        name: "",
        phone: "",
        email: "",
        eventType: "",
        eventDate: "",
        message: "",
      });
    }, 1500);
  };

  return (
    <Transition>
      <div className="bg-[#0B0B0B] min-h-screen py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-20">
            <span className="text-gold-500 text-xs uppercase tracking-widest block mb-4">
              Connect
            </span>
            <h1 className="font-serif text-4xl md:text-6xl text-white tracking-wider font-light mb-6">
              Begin Your Legacy
            </h1>
            <p className="max-w-xl mx-auto text-sm text-luxury-gray-400 font-light leading-relaxed">
              We look forward to writing your story. Fill out our detailed booking sheet below, or contact the studio manager directly.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-32 items-start">
            {/* Contact details & Map */}
            <div className="lg:col-span-5 flex flex-col gap-10">
              <div className="glass-panel border border-white/5 p-8 md:p-10 flex flex-col gap-8">
                <h3 className="font-serif text-2xl text-white tracking-wider font-light">Promises HQ</h3>
                
                <div className="flex items-start gap-4 text-sm font-light text-luxury-gray-300">
                  <MapPin className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white block font-medium mb-1">Studio Address</span>
                    <p className="leading-relaxed">128 Luxury Boulevard, Suite A, Colombo 00700, Sri Lanka</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 text-sm font-light text-luxury-gray-300">
                  <Phone className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white block font-medium mb-1">Direct Hotline</span>
                    <a href="tel:+94771234567" className="hover:text-gold-500 transition-colors">+94 77 123 4567</a>
                  </div>
                </div>

                <div className="flex items-start gap-4 text-sm font-light text-luxury-gray-300">
                  <Mail className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white block font-medium mb-1">Mail Queries</span>
                    <a href="mailto:studio@promisesfoto.com" className="hover:text-gold-500 transition-colors">studio@promisesfoto.com</a>
                  </div>
                </div>

                {/* WhatsApp & Email shortcuts */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-white/5">
                  <a
                    href="https://wa.me/94771234567?text=Hello%20I%20would%20like%20to%20book%20a%20photoshoot"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 text-center bg-gold-500 text-black text-xs font-semibold uppercase tracking-widest hover:bg-white transition-colors cursor-pointer"
                  >
                    WhatsApp Chat
                  </a>
                  <a
                    href="mailto:studio@promisesfoto.com"
                    className="flex-1 py-3 text-center border border-white/10 text-white text-xs font-semibold uppercase tracking-widest hover:bg-white hover:text-black hover:border-white transition-all cursor-pointer"
                  >
                    Email Studio
                  </a>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="glass-panel border border-white/5 aspect-[4/3] relative overflow-hidden flex items-center justify-center text-center p-8">
                <div className="absolute inset-0 bg-[#070707] opacity-60 pointer-events-none" />
                <div className="relative z-10 flex flex-col items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-500">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-serif text-white tracking-widest font-light">Colombo, Sri Lanka</span>
                  <p className="text-xs text-luxury-gray-400 max-w-[280px] font-light leading-relaxed">
                    Interactive Map rendering disabled for luxury privacy. Coordinates: 6.9271° N, 79.8612° E.
                  </p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-7">
              <form onSubmit={handleSubmit} className="glass-panel border border-white/5 p-8 md:p-12 flex flex-col gap-6 bg-[#070707]">
                <h3 className="font-serif text-2xl text-white tracking-wider font-light mb-4">Commission Booking Sheet</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-[10px] tracking-widest uppercase text-luxury-gray-400 font-medium">Your Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Sterling Vance"
                      className={`w-full bg-[#0B0B0B] border px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-500 transition-colors font-light rounded-none placeholder-luxury-gray-600 ${
                        errors.name ? "border-red-500/60" : "border-white/5"
                      }`}
                    />
                    {errors.name && <span className="text-[10px] text-red-500/80 font-light mt-0.5">{errors.name}</span>}
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="phone" className="text-[10px] tracking-widest uppercase text-luxury-gray-400 font-medium">Phone Number *</label>
                    <input
                      type="text"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +94 77 123 4567"
                      className={`w-full bg-[#0B0B0B] border px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-500 transition-colors font-light rounded-none placeholder-luxury-gray-600 ${
                        errors.phone ? "border-red-500/60" : "border-white/5"
                      }`}
                    />
                    {errors.phone && <span className="text-[10px] text-red-500/80 font-light mt-0.5">{errors.phone}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Email */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-[10px] tracking-widest uppercase text-luxury-gray-400 font-medium">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. client@example.com"
                      className={`w-full bg-[#0B0B0B] border px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-500 transition-colors font-light rounded-none placeholder-luxury-gray-600 ${
                        errors.email ? "border-red-500/60" : "border-white/5"
                      }`}
                    />
                    {errors.email && <span className="text-[10px] text-red-500/80 font-light mt-0.5">{errors.email}</span>}
                  </div>

                  {/* Event Type */}
                  <div className="flex flex-col gap-2 relative">
                    <label htmlFor="eventType" className="text-[10px] tracking-widest uppercase text-luxury-gray-400 font-medium">Event Category *</label>
                    <div className="relative">
                      <select
                        id="eventType"
                        name="eventType"
                        value={formData.eventType}
                        onChange={handleChange}
                        className={`w-full bg-[#0B0B0B] border px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-500 transition-colors font-light rounded-none appearance-none placeholder-luxury-gray-600 ${
                          errors.eventType ? "border-red-500/60" : "border-white/5"
                        }`}
                      >
                        <option value="" disabled>Select category...</option>
                        <option value="Weddings">Wedding Photography / Film</option>
                        <option value="Pre Wedding">Pre-Wedding Session</option>
                        <option value="Engagement">Engagement Shoot</option>
                        <option value="Birthday">Birthday Event</option>
                        <option value="Baby Shoot">Baby Portrait Shoot</option>
                        <option value="Maternity">Maternity Shoot</option>
                        <option value="Fashion">Fashion Editorial Campaign</option>
                        <option value="Commercial">Commercial Product Campaign</option>
                        <option value="Other">Other Custom Request</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-luxury-gray-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                    {errors.eventType && <span className="text-[10px] text-red-500/80 font-light mt-0.5">{errors.eventType}</span>}
                  </div>
                </div>

                {/* Event Date */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="eventDate" className="text-[10px] tracking-widest uppercase text-luxury-gray-400 font-medium">Desired Commission Date *</label>
                  <input
                    type="date"
                    id="eventDate"
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleChange}
                    className={`w-full bg-[#0B0B0B] border px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-500 transition-colors font-light rounded-none ${
                      errors.eventDate ? "border-red-500/60" : "border-white/5"
                    }`}
                  />
                  {errors.eventDate && <span className="text-[10px] text-red-500/80 font-light mt-0.5">{errors.eventDate}</span>}
                </div>

                {/* Message */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-[10px] tracking-widest uppercase text-luxury-gray-400 font-medium">Your Detailed Query *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your story, timeline, locations, or key aspirations..."
                    className={`w-full bg-[#0B0B0B] border px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-500 transition-colors font-light rounded-none placeholder-luxury-gray-600 resize-none ${
                      errors.message ? "border-red-500/60" : "border-white/5"
                    }`}
                  />
                  {errors.message && <span className="text-[10px] text-red-500/80 font-light mt-0.5">{errors.message}</span>}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full mt-4 py-4 bg-gold-500 hover:bg-white text-black font-semibold text-xs tracking-widest uppercase flex items-center justify-center gap-2 transition-colors duration-500 cursor-pointer disabled:bg-gold-500/50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span>Submitting Details...</span>
                  ) : (
                    <>
                      <span>Transmit Request</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* FAQ Accordion Section */}
          <section className="border-t border-white/5 pt-20">
            <div className="text-center mb-16">
              <span className="text-gold-500 text-xs uppercase tracking-widest block mb-4">FAQ</span>
              <h2 className="font-serif text-3xl md:text-4xl text-white tracking-wider font-light">Common Inquiries</h2>
            </div>
            <Accordion items={FAQ_ITEMS} />
          </section>
        </div>
      </div>

      {/* Success Modal Overlay */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowSuccess(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md px-6"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel border border-gold-500/20 max-w-md w-full bg-[#070707] p-8 text-center flex flex-col items-center gap-6"
            >
              <div className="w-16 h-16 rounded-full bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-500">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl text-white tracking-wider font-light">Transmission Received</h3>
              <p className="text-sm text-luxury-gray-400 font-light leading-relaxed">
                Thank you for choosing Promises Foto Studio. Our studio director will review your booking sheet and reach out to schedule your consult within 24 hours.
              </p>
              <button
                onClick={() => setShowSuccess(false)}
                className="px-8 py-3.5 bg-gold-500 hover:bg-white text-black font-semibold text-xs tracking-widest uppercase transition-colors duration-300 w-full"
              >
                Return to Studio
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Transition>
  );
}

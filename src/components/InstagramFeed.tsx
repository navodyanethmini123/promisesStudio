"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, MessageCircle } from "lucide-react";

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const INSTA_POSTS = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=600&auto=format&fit=crop",
    likes: "1,248",
    comments: "42",
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1591604466107-ec97de577fad?q=80&w=600&auto=format&fit=crop",
    likes: "982",
    comments: "28",
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=600&auto=format&fit=crop",
    likes: "2,045",
    comments: "84",
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=600&auto=format&fit=crop",
    likes: "834",
    comments: "15",
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=600&auto=format&fit=crop",
    likes: "1,529",
    comments: "61",
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=600&auto=format&fit=crop",
    likes: "3,112",
    comments: "109",
  },
];

export default function InstagramFeed() {
  return (
    <section className="py-24 bg-[#0B0B0B] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gold-500 text-xs uppercase tracking-widest block mb-4"
          >
            Social Canvas
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-3xl md:text-5xl text-white tracking-wider mb-6 font-light"
          >
            Stories Captured On Instagram
          </motion.h2>
          <motion.a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 text-sm text-luxury-gray-400 hover:text-gold-500 transition-colors uppercase tracking-widest"
          >
            <InstagramIcon className="w-4 h-4" />
            @promises_foto_studio
          </motion.a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          {INSTA_POSTS.map((post, idx) => (
            <motion.a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="relative aspect-square overflow-hidden group bg-luxury-gray-900 border border-white/5 cursor-pointer"
            >
              <Image
                src={post.url}
                alt="Instagram preview"
                fill
                sizes="(max-width: 768px) 50vw, 16vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-4 transition-opacity duration-300">
                <div className="flex items-center gap-1 text-white text-sm">
                  <Heart className="w-4 h-4 fill-gold-500 text-gold-500" />
                  <span>{post.likes}</span>
                </div>
                <div className="flex items-center gap-1 text-white text-sm">
                  <MessageCircle className="w-4 h-4 text-white" />
                  <span>{post.comments}</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

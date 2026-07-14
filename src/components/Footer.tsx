import React from "react";
import Link from "next/link";
import { Camera, Mail, MapPin, Phone } from "lucide-react";

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const YoutubeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" />
  </svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#070707] border-t border-white/5 pt-16 pb-8 text-luxury-gray-400">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        {/* Brand Column */}
        <div className="flex flex-col gap-6">
          <Link href="/" className="flex items-center gap-2">
            <Camera className="w-6 h-6 text-gold-500" />
            <span className="font-serif text-xl md:text-2xl tracking-widest font-light text-white">
              PROMISES<span className="text-gold-500">.</span>
            </span>
          </Link>
          <p className="text-sm font-light leading-relaxed">
            Capturing your most sacred promises, defining cinematic excellence, and preserving luxury memories that stand the test of time.
          </p>
          <div className="flex items-center gap-4 mt-2">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-gold-500 hover:text-[#0B0B0B] hover:border-gold-500 transition-all duration-300"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-gold-500 hover:text-[#0B0B0B] hover:border-gold-500 transition-all duration-300"
            >
              <FacebookIcon className="w-4 h-4" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-gold-500 hover:text-[#0B0B0B] hover:border-gold-500 transition-all duration-300"
            >
              <YoutubeIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div>
          <h4 className="font-serif text-white tracking-wider text-sm uppercase mb-6 font-medium">Quick Links</h4>
          <ul className="flex flex-col gap-3 text-sm font-light">
            <li>
              <Link href="/" className="hover:text-gold-500 transition-colors">Home</Link>
            </li>
            <li>
              <Link href="/portfolio" className="hover:text-gold-500 transition-colors">Portfolio</Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-gold-500 transition-colors">About Story</Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-gold-500 transition-colors">Services</Link>
            </li>
            <li>
              <Link href="/pricing" className="hover:text-gold-500 transition-colors">Pricing Packages</Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-gold-500 transition-colors">Book Now</Link>
            </li>
          </ul>
        </div>

        {/* Services Column */}
        <div>
          <h4 className="font-serif text-white tracking-wider text-sm uppercase mb-6 font-medium">Our Services</h4>
          <ul className="flex flex-col gap-3 text-sm font-light">
            <li>
              <Link href="/services" className="hover:text-gold-500 transition-colors">Wedding Photography</Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-gold-500 transition-colors">Wedding Cinematography</Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-gold-500 transition-colors">Pre Wedding Shoots</Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-gold-500 transition-colors">Drone Cinematography</Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-gold-500 transition-colors">Fashion & Commercial</Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-gold-500 transition-colors">Baby & Maternity Shoot</Link>
            </li>
          </ul>
        </div>

        {/* Contact Info Column */}
        <div>
          <h4 className="font-serif text-white tracking-wider text-sm uppercase mb-6 font-medium">Promises Studio</h4>
          <ul className="flex flex-col gap-4 text-sm font-light">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-gold-500 shrink-0" />
              <span>
                128 Luxury Boulevard, Suite A,<br />
                Colombo 00700, Sri Lanka
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-gold-500 shrink-0" />
              <span>+94 77 123 4567</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-gold-500 shrink-0" />
              <span>studio@promisesfoto.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-light">
        <p>© {currentYear} Promises Foto Studio. All Rights Reserved.</p>
        <p className="tracking-wider">
          Crafted for <span className="text-gold-500 font-medium">Luxury & Love</span>
        </p>
      </div>
    </footer>
  );
}

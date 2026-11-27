import React from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";
import { company } from "../config/company";

const Footer = () => {
  return (
    <footer className="relative bg-[#0B1324] text-slate-300 border-t border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2 space-y-4">
            <Logo />
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              Strategic legal counsel and commercial advisory for modern enterprises and high-growth ventures.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059] mb-5">
              Navigation
            </h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/for-businesses" className="hover:text-white transition-colors">For Businesses</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059] mb-5">
              CONTACT
            </h4>
            <ul className="space-y-3 text-sm text-slate-300">
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Send us an enquiry
                </Link>
              </li>
              <li className="text-slate-400 leading-relaxed">
                Belvo Ventures Group, Peru Baug, Goregaon East, Mumbai, Maharashtra 400063, India
              </li>
              <li>
                <a href="tel:+918928466820" className="text-white font-medium hover:text-[#C5A059] transition-colors">
                  +91 8928466820
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {company?.name || "Verdict Beach"}. All rights reserved.</p>
          <p>A Belvo Ventures Group Vertical</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
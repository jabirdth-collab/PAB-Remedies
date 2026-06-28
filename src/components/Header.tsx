/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Cross, Menu, X, Phone, FileText, Download, Code } from "lucide-react";

interface HeaderProps {
  activeView: "live" | "export";
  onViewChange: (view: "live" | "export") => void;
}

export default function Header({ activeView, onViewChange }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    onViewChange("live");
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  return (
    <header
      id="main-header"
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg py-2.5 border-b border-emerald-500/10"
          : "bg-white/80 backdrop-blur-md py-4 border-b border-slate-100"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1 flex justify-between items-center">
        {/* Brand Logo */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("hero");
          }}
          className="flex items-center gap-3 group"
          id="header-logo"
        >
          <div className="bg-[#0B8F72] text-white p-2.5 rounded-xl shadow-md group-hover:scale-105 transition-transform flex items-center justify-center">
            <Cross className="w-5 h-5 text-white fill-white animate-pulse" />
          </div>
          <div>
            <span className="font-poppins font-bold text-lg sm:text-xl text-slate-900 tracking-tight flex items-center gap-1.5">
              PAB REMEDIES
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2ECC71] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2ECC71]"></span>
              </span>
            </span>
            <p className="text-[9px] text-[#0B8F72] tracking-widest uppercase font-semibold">
              Chemists & Medical Store
            </p>
          </div>
        </a>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 font-medium text-sm">
          <button
            onClick={() => scrollToSection("hero")}
            className={`transition-colors cursor-pointer ${
              activeView === "live" ? "text-[#0B8F72] font-semibold" : "text-slate-600 hover:text-[#0B8F72]"
            }`}
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection("services")}
            className="text-slate-600 hover:text-[#0B8F72] transition-colors cursor-pointer"
          >
            Services
          </button>
          <button
            onClick={() => scrollToSection("catalog")}
            className="text-slate-600 hover:text-[#0B8F72] transition-colors cursor-pointer"
          >
            Browse Medicines
          </button>
          <button
            onClick={() => scrollToSection("upload-rx")}
            className="text-slate-600 hover:text-[#0B8F72] transition-colors cursor-pointer"
          >
            Upload Prescription
          </button>
          <button
            onClick={() => scrollToSection("faq")}
            className="text-slate-600 hover:text-[#0B8F72] transition-colors cursor-pointer"
          >
            FAQs
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="text-slate-600 hover:text-[#0B8F72] transition-colors cursor-pointer"
          >
            Contact
          </button>
        </nav>

        {/* Action Buttons & Exporter Toggle */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={() => onViewChange(activeView === "live" ? "export" : "live")}
            id="cpanel-toggle-btn"
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
              activeView === "export"
                ? "bg-[#1B5E20] text-white border-transparent shadow-md"
                : "bg-emerald-50 text-[#0B8F72] border-emerald-100 hover:bg-emerald-100"
            }`}
          >
            <Code className="w-3.5 h-3.5" />
            {activeView === "export" ? "View Live Preview" : "Download cPanel Files"}
          </button>

          <a
            href="tel:09888687080"
            id="header-call-btn"
            className="flex items-center gap-1.5 border border-[#0B8F72]/30 text-[#0B8F72] px-4 py-2 rounded-xl text-xs font-semibold hover:bg-[#0B8F72] hover:text-white transition-all"
          >
            <Phone className="w-3.5 h-3.5" />
            Call Store
          </a>
        </div>

        {/* Mobile Menu Action & Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={() => onViewChange(activeView === "live" ? "export" : "live")}
            className="flex items-center gap-1 bg-emerald-50 text-[#0B8F72] border border-emerald-100/50 px-2.5 py-1.5 rounded-lg text-xs font-bold"
          >
            <Code className="w-3 h-3" />
            {activeView === "export" ? "Live" : "cPanel Code"}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-slate-700 hover:text-[#0B8F72] p-1.5 rounded-lg border border-slate-100 bg-slate-50"
            id="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden bg-white border-t border-slate-100 py-4 px-6 space-y-3 shadow-xl absolute w-full left-0 animate-in fade-in slide-in-from-top-4 duration-200"
        >
          <button
            onClick={() => scrollToSection("hero")}
            className="block w-full text-left text-[#0B8F72] font-semibold py-2 border-b border-slate-50"
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection("services")}
            className="block w-full text-left text-slate-700 hover:text-[#0B8F72] font-medium py-2 border-b border-slate-50"
          >
            Services
          </button>
          <button
            onClick={() => scrollToSection("catalog")}
            className="block w-full text-left text-slate-700 hover:text-[#0B8F72] font-medium py-2 border-b border-slate-50"
          >
            Browse Medicines
          </button>
          <button
            onClick={() => scrollToSection("upload-rx")}
            className="block w-full text-left text-slate-700 hover:text-[#0B8F72] font-medium py-2 border-b border-slate-50"
          >
            Upload Prescription
          </button>
          <button
            onClick={() => scrollToSection("faq")}
            className="block w-full text-left text-slate-700 hover:text-[#0B8F72] font-medium py-2 border-b border-slate-50"
          >
            FAQs
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="block w-full text-left text-slate-700 hover:text-[#0B8F72] font-medium py-2 border-b border-slate-50"
          >
            Contact
          </button>

          <div className="pt-2 flex flex-col gap-2.5">
            <a
              href="tel:09888687080"
              className="flex items-center justify-center gap-2 border border-[#0B8F72] text-[#0B8F72] py-2.5 rounded-xl font-bold text-sm"
            >
              <Phone className="w-4 h-4" /> Call 09888687080
            </a>
            <button
              onClick={() => scrollToSection("upload-rx")}
              className="flex items-center justify-center gap-2 bg-[#0B8F72] text-white py-2.5 rounded-xl font-bold text-sm shadow-md shadow-brand-primary/20"
            >
              <FileText className="w-4 h-4" /> Upload Prescription
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { ArrowUp, Phone, MessageSquare } from "lucide-react";

export default function FloatingControls() {
  const [showScrollBtn, setShowScrollBtn] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setShowScrollBtn(true);
      } else {
        setShowScrollBtn(false);
      }
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
      {/* Back To Top */}
      {showScrollBtn && (
        <button
          onClick={scrollToTop}
          id="scroll-to-top"
          className="bg-slate-900 hover:bg-[#0B8F72] text-white p-3 rounded-full shadow-lg transition-all transform hover:scale-105 cursor-pointer flex items-center justify-center border border-slate-800"
          title="Back to Top"
        >
          <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      )}

      {/* Floating Call */}
      <a
        href="tel:09888687080"
        id="floating-call-btn"
        className="bg-[#0B8F72] text-white p-4 rounded-full shadow-2xl flex items-center justify-center hover:scale-105 transition-all relative group"
        title="Call Store Now"
      >
        <span className="absolute inset-0 rounded-full bg-[#0B8F72] opacity-30 animate-ping group-hover:animate-none"></span>
        <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
      </a>

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/919888687080"
        target="_blank"
        id="floating-whatsapp-btn"
        className="bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center hover:scale-105 transition-all"
        title="WhatsApp Order Helpline"
      >
        <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
      </a>
    </div>
  );
}

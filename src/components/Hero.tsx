/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { PhoneCall, FileText, CheckCircle, MapPin, Clock } from "lucide-react";

export default function Hero() {
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format to Patna time or current local time
      const formatted = now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });
      setCurrentTime(formatted);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleUploadClick = () => {
    const el = document.getElementById("upload-rx");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative pt-8 pb-16 md:py-24 bg-[#F8FCFB] overflow-hidden">
      {/* Visual background ambient blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-[#0B8F72]/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-[#2ECC71]/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8 animate-in fade-in slide-in-from-left-6 duration-700">
            {/* Live Indicator */}
            <div className="inline-flex flex-wrap items-center gap-2 bg-emerald-50 text-[#0B8F72] px-3.5 py-2 rounded-full text-xs font-bold uppercase tracking-wider border border-emerald-100/50 shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2ECC71] animate-ping"></span>
              <span>Open 24/7 opposite Parwati Mandir</span>
              <span className="text-slate-300">|</span>
              <span className="flex items-center gap-1 font-mono lowercase text-slate-600 font-normal">
                <Clock className="w-3.5 h-3.5 text-[#0B8F72]" />
                {currentTime || "00:00:00 AM"}
              </span>
            </div>

            <h1 className="font-poppins font-bold text-4xl sm:text-5xl lg:text-6xl text-slate-900 leading-tight tracking-tight">
              Trusted Medical Store in <span className="text-[#0B8F72]">Patna</span>
            </h1>

            <p className="text-slate-600 text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl">
              24x7 Medicine Availability • Genuine Medicines • Home Delivery • Prescription Upload
            </p>

            <p className="text-slate-500 text-sm md:text-base max-w-xl">
              Serving Machuatoli, Patna for years. We stock 100% original healthcare products, specialized diabetes/heart medications, surgical items, and provide swift home delivery in Patna within 30-45 minutes.
            </p>

            {/* Visual Mini Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-200/60">
              <div className="space-y-0.5">
                <p className="text-xl font-bold text-[#0B8F72] font-poppins">100%</p>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Authentic</p>
              </div>
              <div className="space-y-0.5">
                <p className="text-xl font-bold text-[#0B8F72] font-poppins">30-45m</p>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Patna Delivery</p>
              </div>
              <div className="space-y-0.5">
                <p className="text-xl font-bold text-[#0B8F72] font-poppins">24/7</p>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Emergency Support</p>
              </div>
              <div className="space-y-0.5">
                <p className="text-xl font-bold text-[#0B8F72] font-poppins">4.9 ★</p>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Top Rated</p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a
                href="tel:09888687080"
                id="hero-call-now"
                className="flex items-center justify-center gap-2.5 bg-slate-950 hover:bg-slate-900 text-white px-8 py-4 rounded-xl font-bold text-base transition-all shadow-lg shadow-slate-950/10 cursor-pointer"
              >
                <PhoneCall className="w-5 h-5" /> Call: 09888687080
              </a>
              <button
                onClick={handleUploadClick}
                id="hero-upload-rx"
                className="flex items-center justify-center gap-2.5 bg-[#0B8F72] hover:bg-[#1B5E20] text-white px-8 py-4 rounded-xl font-bold text-base transition-all shadow-lg shadow-[#0B8F72]/20 cursor-pointer"
              >
                <FileText className="w-5 h-5" /> Upload Prescription
              </button>
            </div>
          </div>

          {/* Right Image/Illustration Column */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0 animate-in fade-in slide-in-from-right-6 duration-700">
            <div className="relative mx-auto max-w-[400px] lg:max-w-none">
              {/* Subtle visual rotates */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0B8F72] to-[#2ECC71] rounded-3xl opacity-10 blur-xl rotate-6 scale-105"></div>

              {/* High Quality Pharmacy Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1585435557343-3b092031a831?q=80&w=800&auto=format&fit=crop"
                  alt="PAB Remedies Medical Store Patna"
                  referrerPolicy="no-referrer"
                  className="w-full h-[320px] sm:h-[400px] lg:h-[460px] object-cover hover:scale-105 transition-transform duration-700"
                />

                {/* Overlaid Pill Badge on Image */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl flex items-center gap-4 border border-white/40 shadow-xl">
                  <div className="bg-emerald-50 text-[#0B8F72] p-3 rounded-xl">
                    <CheckCircle className="w-6 h-6 text-[#0B8F72]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Government Licensed Store</h4>
                    <p className="text-xs text-slate-500">Shop No. 1, Machuatoli, Patna</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

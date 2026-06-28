/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Cross, MapPin, Phone, MessageSquare, Clock } from "lucide-react";

export default function Footer() {
  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-900/40 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 border-b border-slate-800/60 pb-12">
          {/* Col 1: Brand details */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-[#0B8F72] text-white p-2 rounded-lg">
                <Cross className="w-4 h-4 text-white fill-white" />
              </div>
              <div>
                <span className="font-poppins font-bold text-base text-white tracking-tight">
                  PAB REMEDIES
                </span>
                <p className="text-[9px] tracking-widest text-[#0B8F72] uppercase font-bold">
                  Patna Chemists & Druggists
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Your highly trusted local chemists and medical store in Patna. Delivering authentic prescription medications, pediatric formulas, surgical care appliances, and emergency support opposite Parwati Mandir.
            </p>
            <div className="text-[10px] text-slate-500 font-mono tracking-wide uppercase">
              REGISTRATION NO: 800004/PH
            </div>
          </div>

          {/* Col 2: Services Quick Links */}
          <div className="lg:col-span-2.5 space-y-3.5">
            <h4 className="font-poppins font-semibold text-xs text-white uppercase tracking-wider">
              Our Services
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => scrollToId("upload-rx")}
                  className="hover:text-emerald-400 cursor-pointer text-left transition-colors"
                >
                  Prescription Upload
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToId("catalog")}
                  className="hover:text-emerald-400 cursor-pointer text-left transition-colors"
                >
                  Browse Medicines
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToId("services")}
                  className="hover:text-emerald-400 cursor-pointer text-left transition-colors"
                >
                  Doorstep Delivery
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToId("faq")}
                  className="hover:text-emerald-400 cursor-pointer text-left transition-colors"
                >
                  FAQs
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Categories Links */}
          <div className="lg:col-span-2.5 space-y-3.5">
            <h4 className="font-poppins font-semibold text-xs text-white uppercase tracking-wider">
              Medicine Categories
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => scrollToId("catalog")}
                  className="hover:text-emerald-400 cursor-pointer text-left transition-colors"
                >
                  Prescription Drugs
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToId("catalog")}
                  className="hover:text-emerald-400 cursor-pointer text-left transition-colors"
                >
                  OTC & Baby Care
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToId("catalog")}
                  className="hover:text-emerald-400 cursor-pointer text-left transition-colors"
                >
                  Diabetes Care
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToId("catalog")}
                  className="hover:text-emerald-400 cursor-pointer text-left transition-colors"
                >
                  Surgical & Devices
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Address Info */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="font-poppins font-semibold text-xs text-white uppercase tracking-wider">
              Contact Store
            </h4>
            <div className="space-y-3 text-xs text-slate-400">
              <p className="flex items-start gap-2.5 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#0B8F72] shrink-0 mt-0.5" />
                Shop No.1, Arya Kumar Road, Opp Parwati Mandir, Machuatoli, Patna 800004
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#0B8F72] shrink-0" />
                <span>Call Store: 09888687080</span>
              </p>
              <p className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-[#0B8F72] shrink-0" />
                <span>WhatsApp: +91 9888687080</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#0B8F72] shrink-0" />
                <span>Open 24 Hours / 7 Days</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-slate-500">
          <p>© 2026 PAB Remedies Chemists and Medical Store. All rights reserved.</p>
          <div className="flex items-center gap-3 tracking-wider uppercase font-bold text-slate-400">
            <span>Machuatoli, Patna, Bihar</span>
            <span>•</span>
            <span>Premium Healthcare</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

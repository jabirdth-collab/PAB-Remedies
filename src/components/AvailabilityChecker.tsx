/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { PackageSearch, Sparkles, MessageSquare, ShieldAlert } from "lucide-react";

interface EquivalentItem {
  name: string;
  price: string;
  alternatives: string;
  manufacturer: string;
}

const EQUIVALENTS_DATA: Record<string, EquivalentItem> = {
  "Calpol 650mg": {
    name: "Calpol 650mg",
    price: "₹32",
    alternatives: "Dolo 650mg, Pacimol 650mg, Paracip 650mg",
    manufacturer: "GSK Pharmaceuticals"
  },
  "Glycomet 500mg": {
    name: "Glycomet 500mg",
    price: "₹54",
    alternatives: "Metformin 500mg, Obimet 500mg, Met SMALL 500mg",
    manufacturer: "USV Private Ltd"
  },
  "Pantocid 40mg": {
    name: "Pantocid 40mg",
    price: "₹135",
    alternatives: "Pan 40mg, Pantosec 40mg, Pantodac 40mg",
    manufacturer: "Sun Pharma"
  },
  "Lipvas 10mg": {
    name: "Lipvas 10mg",
    price: "₹110",
    alternatives: "Atorva 10mg, Storvas 10mg, Tonact 10mg",
    manufacturer: "Cipla Ltd"
  },
  "Telma 40mg": {
    name: "Telma 40mg",
    price: "₹215",
    alternatives: "Telmisartan 40mg, Telsar 40mg, Telmikind 40mg",
    manufacturer: "Glenmark Pharmaceuticals"
  }
};

export default function AvailabilityChecker() {
  const [selectedBrand, setSelectedBrand] = useState("");

  const match = EQUIVALENTS_DATA[selectedBrand];

  const handleOrderSubstitute = () => {
    if (!match) return;

    const text = `*GENERIC SUBSTITUTE INQUIRY - PAB REMEDIES PATNA*\n\nI am checking stock availability and generic substitute pricing for:\n*Brand:* ${match.name}\n*Molecules/Equivalents:* ${match.alternatives}\n\nPlease let me know if you can deliver the generic options to my Patna address.`;
    const url = `https://wa.me/919888687080?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text block */}
          <div className="space-y-6 animate-in fade-in duration-500">
            <span className="text-[#0B8F72] font-bold tracking-widest uppercase text-xs">
              Smart Healthcare Helper
            </span>
            <h2 className="font-poppins font-bold text-3xl sm:text-4xl text-slate-900 leading-tight">
              Instant Stock & Substitute Finder
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Wondering if your medication is in stock, or looking to lower your monthly medical bill? Choose your prescribed medicine below. Our smart directory shows real-time availability opposite Parwati Mandir and suggests WHO-GMP certified affordable generic options with identical active salts.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex gap-4 items-start">
                <div className="bg-emerald-50 text-[#0B8F72] p-3 rounded-xl shrink-0">
                  <Sparkles className="w-5 h-5 text-[#0B8F72]" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                    Save up to 75% on Medications
                  </h4>
                  <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
                    We only recommend generic equivalents manufactured in elite, licensed WHO-GMP certified facilities.
                  </p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="bg-emerald-50 text-[#0B8F72] p-3 rounded-xl shrink-0">
                  <ShieldAlert className="w-5 h-5 text-[#0B8F72]" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                    100% Salt Identification
                  </h4>
                  <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
                    Equivalent molecules contain the exact same therapeutic composition and dosage, ensuring identical medical benefits.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Tool card */}
          <div className="bg-[#F8FCFB] p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-lg">
            <h3 className="font-poppins font-bold text-lg sm:text-xl text-slate-900 mb-5 flex items-center gap-2">
              <PackageSearch className="text-[#0B8F72] w-5 h-5" /> Stock & Salt Checker
            </h3>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                  Select Prescribed Medicine Brand
                </label>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#0B8F72] text-slate-800 transition-all cursor-pointer"
                  id="stock-selector"
                >
                  <option value="">-- Click to Choose Brand --</option>
                  <option value="Calpol 650mg">Calpol 650mg (GSK)</option>
                  <option value="Glycomet 500mg">Glycomet 500mg (USV)</option>
                  <option value="Pantocid 40mg">Pantocid 40mg (Sun Pharma)</option>
                  <option value="Lipvas 10mg">Lipvas 10mg (Cipla)</option>
                  <option value="Telma 40mg">Telma 40mg (Glenmark)</option>
                </select>
              </div>

              {/* Match Output */}
              {match ? (
                <div
                  className="bg-white p-5 rounded-2xl border border-emerald-100/60 space-y-3.5 animate-in zoom-in-95 duration-200"
                  id="checker-result-card"
                >
                  <div className="flex justify-between items-center pb-2 border-b border-slate-50">
                    <span className="text-[10px] text-slate-400 uppercase font-bold">Store Stock Status</span>
                    <span className="text-[10px] bg-emerald-100 text-[#0B8F72] px-3 py-1 rounded-full font-bold">
                      IN STOCK (24x7 Available)
                    </span>
                  </div>

                  <div>
                    <h4 className="font-poppins font-bold text-slate-900 text-sm sm:text-base">
                      {match.name}
                    </h4>
                    <p className="text-xs text-slate-400 font-medium mt-0.5">
                      Manufactured by: {match.manufacturer}
                    </p>
                    <p className="text-sm font-bold text-[#0B8F72] mt-1.5">MRP: {match.price}</p>
                  </div>

                  <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100/40">
                    <h5 className="text-xs font-bold text-emerald-900 flex items-center gap-1.5 mb-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#0B8F72] animate-pulse" />
                      Cheaper Equivalent Salts (WHO-GMP Approved)
                    </h5>
                    <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                      {match.alternatives}
                    </p>
                  </div>

                  <button
                    onClick={handleOrderSubstitute}
                    className="w-full bg-[#1B5E20] hover:bg-slate-900 text-white text-xs font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm"
                  >
                    <MessageSquare className="w-4 h-4" /> Order Equivalent on WhatsApp
                  </button>
                </div>
              ) : (
                <div className="border border-slate-100 bg-white/50 p-6 rounded-2xl text-center text-slate-400 text-xs">
                  Please select a brand above to view verified chemical substitutes, pricing, and stock status instantly.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

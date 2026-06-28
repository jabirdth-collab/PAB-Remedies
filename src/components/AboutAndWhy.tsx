/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ThumbsUp, Percent, Award, Sparkles, HeartPulse, UserCheck, ShieldAlert } from "lucide-react";

export default function AboutAndWhy() {
  return (
    <div id="about-us-container">
      {/* ABOUT US SUBSECTION */}
      <section id="about" className="py-16 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Visual Column */}
            <div className="lg:col-span-5 relative animate-in fade-in duration-500">
              <div className="relative">
                <div className="absolute inset-0 bg-[#0B8F72]/10 rounded-3xl rotate-3 scale-105"></div>
                <img
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=600&auto=format&fit=crop"
                  alt="Experienced Pharmacist Store"
                  referrerPolicy="no-referrer"
                  className="relative rounded-3xl shadow-xl w-full h-[380px] object-cover border-4 border-white"
                />
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-[#0B8F72] font-bold tracking-widest uppercase text-xs">
                About Our Pharmacy
              </span>
              <h2 className="font-poppins font-bold text-3xl sm:text-4xl text-slate-900 leading-tight">
                Experienced Pharmacy Trusted by Hundreds of Patna Families
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                PAB Remedies has been a landmark chemist shop and medical store in Patna. Located right opposite Parwati Mandir, Machuatoli, we stock a vast, verified range of healthcare items, original diabetic medicines, cardiovascular medications, respiratory salts, pediatric care goods, and premium diagnostics devices.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-start gap-3">
                  <ThumbsUp className="w-5 h-5 text-[#0B8F72] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Customer First Policy</h4>
                    <p className="text-xs text-slate-500">
                      Our pharmacists offer friendly, free, professional counseling.
                    </p>
                  </div>
                </div>
                <div className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-start gap-3">
                  <Percent className="w-5 h-5 text-[#0B8F72] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Reasonable Rates</h4>
                    <p className="text-xs text-slate-500">
                      Exceptional discounts on monthly diabetes refills.
                    </p>
                  </div>
                </div>
                <div className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-start gap-3">
                  <Award className="w-5 h-5 text-[#0B8F72] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Quality Assurance</h4>
                    <p className="text-xs text-slate-500">
                      Rigid testing of batch expiries and cold chains.
                    </p>
                  </div>
                </div>
                <div className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-[#0B8F72] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Genuine Stocks</h4>
                    <p className="text-xs text-slate-500">
                      100% authentic medicine directly from authorized distributors.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US GRID SECTION */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[#0B8F72] font-bold tracking-widest uppercase text-xs">
              Why Choose Us
            </span>
            <h2 className="font-poppins font-bold text-3xl text-slate-900 mt-1">
              Patna's Preferred Healthcare Partner
            </h2>
            <p className="text-slate-500 mt-3 text-sm">
              We focus on delivering high-quality client care and premium, original stock at optimized retail prices.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100/50 hover:shadow-md transition-all group">
              <div className="bg-emerald-50 text-[#0B8F72] p-3 rounded-xl w-fit group-hover:bg-[#0B8F72] group-hover:text-white transition-colors">
                <UserCheck className="w-5 h-5" />
              </div>
              <h3 className="font-poppins font-bold text-slate-950 text-base mt-4 mb-2">
                Licensed and Experienced Staff
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Our shop is managed by registered, highly qualified chemists who accurately read prescriptions and suggest matching alternatives safely.
              </p>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100/50 hover:shadow-md transition-all group">
              <div className="bg-emerald-50 text-[#0B8F72] p-3 rounded-xl w-fit group-hover:bg-[#0B8F72] group-hover:text-white transition-colors">
                <HeartPulse className="w-5 h-5" />
              </div>
              <h3 className="font-poppins font-bold text-slate-950 text-base mt-4 mb-2">
                Authenticity Guaranteed
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Zero duplicates. Every strip, bottle, vial, or surgical mask comes with complete lot numbering and authentic lab validations.
              </p>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100/50 hover:shadow-md transition-all group">
              <div className="bg-emerald-50 text-[#0B8F72] p-3 rounded-xl w-fit group-hover:bg-[#0B8F72] group-hover:text-white transition-colors">
                <ThumbsUp className="w-5 h-5" />
              </div>
              <h3 className="font-poppins font-bold text-slate-950 text-base mt-4 mb-2">
                Excellent Local Trust
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                We have earned the loyalty of hundreds of residents near Machuatoli, Dujra Diara, and surrounding sectors through honest dealings.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

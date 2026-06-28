/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Star, ShieldCheck } from "lucide-react";
import { TESTIMONIALS } from "../data";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[#0B8F72] font-bold tracking-widest uppercase text-xs">
            Patient Stories
          </span>
          <h2 className="font-poppins font-bold text-3xl sm:text-4xl text-slate-900 mt-1">
            What Our Customers Say
          </h2>
          <div className="flex items-center justify-center gap-1.5 mt-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
            ))}
            <span className="text-sm font-bold text-slate-900 ml-1">4.9/5 Rating</span>
            <span className="text-xs text-slate-400 font-medium">
              (from 300+ Patna patients)
            </span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                {/* Stars and verified badge */}
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < Math.floor(review.rating)
                            ? "text-amber-400 fill-amber-400"
                            : "text-slate-200"
                        }`}
                      />
                    ))}
                  </div>
                  {review.verified && (
                    <span className="text-[10px] bg-emerald-50 text-[#0B8F72] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 border border-emerald-100/30">
                      <ShieldCheck className="w-3 h-3 text-[#0B8F72]" /> Verified Buyer
                    </span>
                  )}
                </div>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed italic">
                  "{review.comment}"
                </p>
              </div>

              {/* Patient Info */}
              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-slate-100">
                <div className="bg-[#0B8F72]/10 text-[#0B8F72] w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-xs sm:text-sm">{review.name}</h4>
                  <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-medium">
                    <span>{review.location}</span>
                    <span>•</span>
                    <span>{review.date}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";
import { FAQS } from "../data";

export default function Faqs() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 bg-white border-t border-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Block */}
        <div className="text-center mb-12 animate-in fade-in duration-500">
          <span className="text-[#0B8F72] font-bold tracking-widest uppercase text-xs">
            Got Questions?
          </span>
          <h2 className="font-poppins font-bold text-3xl sm:text-4xl text-slate-900 mt-1">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-500 mt-3 text-sm">
            Read helpful answers to common questions about online ordering, prescription checks, and home deliveries in Patna.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-3.5" id="faq-accordions-group">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-slate-50 rounded-2xl border border-slate-100/80 shadow-sm overflow-hidden transition-all duration-200"
                id={`faq-item-${index}`}
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex justify-between items-center p-5 text-left font-semibold text-slate-900 focus:outline-none hover:bg-emerald-50/10 transition-colors"
                >
                  <span className="flex items-center gap-2.5 text-slate-900 text-sm sm:text-base">
                    <HelpCircle className="w-4 h-4 text-[#0B8F72] shrink-0" />
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#0B8F72] shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div
                    className="px-6 pb-5 text-xs sm:text-sm text-slate-500 leading-relaxed animate-in slide-in-from-top-2 duration-200"
                    id={`faq-answer-${index}`}
                  >
                    <div className="pt-2 border-t border-slate-200/50">
                      {faq.answer}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

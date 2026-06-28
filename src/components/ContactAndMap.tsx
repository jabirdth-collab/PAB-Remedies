/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MapPin, Phone, MessageSquare, Clock, Map } from "lucide-react";

export default function ContactAndMap() {
  return (
    <section id="contact" className="py-16 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-8 animate-in fade-in duration-500">
            <div>
              <span className="text-[#0B8F72] font-bold tracking-widest uppercase text-xs">
                Locate Our Store
              </span>
              <h2 className="font-poppins font-bold text-3xl text-slate-900 mt-1">
                Get in Touch or Visit Store
              </h2>
              <p className="text-slate-500 mt-3 text-sm leading-relaxed">
                PAB Remedies is located in the heart of Patna, right opposite Parwati Mandir in Machuatoli. Visit our physical store or request home delivery anytime.
              </p>
            </div>

            {/* Address cards */}
            <div className="space-y-4">
              <div className="flex gap-4 items-start bg-white p-4.5 rounded-2xl shadow-sm border border-slate-100">
                <div className="bg-emerald-50 text-[#0B8F72] p-2.5 rounded-xl shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Our Location</h4>
                  <p className="text-slate-500 text-xs sm:text-sm mt-1 leading-normal">
                    Shop No.1, Arya Kumar Road, Opposite Parwati Mandir, Machuatoli, Dujra Diara, Patna, Bihar 800004
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start bg-white p-4.5 rounded-2xl shadow-sm border border-slate-100">
                <div className="bg-emerald-50 text-[#0B8F72] p-2.5 rounded-xl shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Emergency Hotlines</h4>
                  <p className="text-slate-500 text-xs mt-1">
                    Store Call:{" "}
                    <a href="tel:09888687080" className="hover:underline font-bold text-slate-900">
                      09888687080
                    </a>
                  </p>
                  <p className="text-slate-500 text-xs">
                    WhatsApp:{" "}
                    <a
                      href="https://wa.me/919888687080"
                      target="_blank"
                      className="hover:underline font-bold text-slate-900"
                    >
                      +91 9888687080
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start bg-white p-4.5 rounded-2xl shadow-sm border border-slate-100">
                <div className="bg-emerald-50 text-[#0B8F72] p-2.5 rounded-xl shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Working Hours</h4>
                  <p className="text-slate-500 text-xs mt-1 font-semibold text-emerald-950">
                    Open 24 Hours • Monday to Sunday
                  </p>
                  <p className="text-[10px] text-[#0B8F72] font-semibold uppercase mt-0.5 tracking-wider">
                    Store never closes, open on public holidays
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap gap-3">
              <a
                href="tel:09888687080"
                className="flex items-center gap-2 bg-slate-950 hover:bg-slate-900 text-white px-6 py-3.5 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-md"
              >
                <Phone className="w-4 h-4" /> Call Now
              </a>
              <a
                href="https://wa.me/919888687080"
                target="_blank"
                className="flex items-center gap-2 bg-[#25D366] hover:bg-[#1EBE57] text-white px-6 py-3.5 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-md"
              >
                <MessageSquare className="w-4 h-4" /> Order on WhatsApp
              </a>
            </div>
          </div>

          {/* Map Column */}
          <div className="lg:col-span-7 relative animate-in fade-in duration-500">
            <div className="bg-slate-100 border border-slate-200/50 p-3 rounded-3xl h-[380px] sm:h-[450px] relative overflow-hidden shadow-lg flex items-center justify-center">
              {/* Google Map iframe embed pointing to Machuatoli Patna */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3597.8037139151247!2d85.14856011142279!3d25.611451114002766!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f29df5ec6a2569%3A0xe2be822dc4d909fa!2sArya%20Kumar%20Rd%2C%20Machhua%20Toli%2C%20Patna%2C%20Bihar%20800004!5e0!3m2!1sen!2sin!4v1719582103444!5m2!1sen!2sin"
                className="w-full h-full rounded-2xl border-0 shadow-inner"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="PAB Remedies Location Map"
              ></iframe>

              {/* Floating Map Detail badge */}
              <div className="absolute bottom-6 left-6 bg-slate-950/90 text-white p-4.5 rounded-2xl backdrop-blur-md max-w-xs border border-white/10 hidden sm:block shadow-xl">
                <span className="text-[10px] text-[#2ECC71] font-bold tracking-widest uppercase block mb-1">
                  Physical Store Address
                </span>
                <p className="text-xs text-slate-300 leading-normal font-medium">
                  Shop No.1, Arya Kumar Road, Opp Parwati Mandir, Machuatoli, Patna
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

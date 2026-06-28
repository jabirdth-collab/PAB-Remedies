/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Phone, MessageSquare, AlertTriangle, ShieldCheck, Heart, Award, ArrowUp } from "lucide-react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import MedicineSearch from "./components/MedicineSearch";
import PrescriptionUpload from "./components/PrescriptionUpload";
import AvailabilityChecker from "./components/AvailabilityChecker";
import ExportPanel from "./components/ExportPanel";
import AboutAndWhy from "./components/AboutAndWhy";
import Testimonials from "./components/Testimonials";
import Faqs from "./components/Faqs";
import ContactAndMap from "./components/ContactAndMap";
import FloatingControls from "./components/FloatingControls";
import Footer from "./components/Footer";

export default function App() {
  const [activeView, setActiveView] = useState<"live" | "export">("live");

  return (
    <div className="bg-[#F8FCFB] min-h-screen text-slate-800 antialiased font-sans flex flex-col justify-between selection:bg-[#0B8F72]/20 selection:text-[#0B8F72]">
      {/* Top Urgent Emergency Alert Marquee */}
      {activeView === "live" && (
        <div className="bg-red-600 text-white py-2.5 px-4 text-center text-xs sm:text-sm font-semibold z-50 relative overflow-hidden shadow-sm">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-center items-center gap-2 sm:gap-6">
            <span className="flex items-center gap-2 animate-pulse">
              <span className="w-2 h-2 rounded-full bg-white"></span>
              <strong>CRITICAL SUPPORT:</strong> 24x7 Emergency Medicine Home Delivery Patna!
            </span>
            <div className="flex items-center gap-4">
              <a
                href="tel:09888687080"
                className="hover:underline flex items-center gap-1 font-bold text-white text-xs sm:text-sm"
              >
                <Phone className="w-3.5 h-3.5 text-white" /> Call Now: 09888687080
              </a>
              <a
                href="https://wa.me/919888687080"
                target="_blank"
                className="hover:underline flex items-center gap-1 font-bold text-green-200 text-xs sm:text-sm"
              >
                <MessageSquare className="w-3.5 h-3.5 text-green-200" /> WhatsApp Rx
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Header */}
      <Header activeView={activeView} onViewChange={setActiveView} />

      {/* Main View Area */}
      <main className="flex-grow">
        {activeView === "live" ? (
          <div className="animate-in fade-in duration-500">
            {/* Hero Section */}
            <Hero />

            {/* Quick trust metrics section */}
            <section id="trust-banners" className="bg-[#0B8F72] text-white py-10 relative z-10 shadow-lg">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                  <div className="space-y-1.5 flex flex-col items-center">
                    <div className="bg-white/10 p-2.5 rounded-full mb-1">
                      <ShieldCheck className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-poppins font-bold text-sm sm:text-base">Genuine Medicines</h3>
                    <p className="text-emerald-100 text-[10px] sm:text-xs">
                      100% Direct from Manufacturers
                    </p>
                  </div>

                  <div className="space-y-1.5 flex flex-col items-center">
                    <div className="bg-white/10 p-2.5 rounded-full mb-1">
                      <Heart className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-poppins font-bold text-sm sm:text-base">Fast Patna Delivery</h3>
                    <p className="text-emerald-100 text-[10px] sm:text-xs">
                      Doorstep arrival in 30-45 mins
                    </p>
                  </div>

                  <div className="space-y-1.5 flex flex-col items-center">
                    <div className="bg-white/10 p-2.5 rounded-full mb-1">
                      <Award className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-poppins font-bold text-sm sm:text-base">24/7 Pharmacy</h3>
                    <p className="text-emerald-100 text-[10px] sm:text-xs">
                      Always open for emergencies
                    </p>
                  </div>

                  <div className="space-y-1.5 flex flex-col items-center">
                    <div className="bg-white/10 p-2.5 rounded-full mb-1">
                      <ShieldCheck className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-poppins font-bold text-sm sm:text-base">Affordable Pricing</h3>
                    <p className="text-emerald-100 text-[10px] sm:text-xs">
                      High discounts on monthly refills
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Direct Browse & Search Catalogue with Interactive Cart */}
            <div id="services" className="scroll-mt-16">
              <MedicineSearch />
            </div>

            {/* Prescription Upload with High-tech scanner simulation */}
            <div id="upload-rx" className="scroll-mt-16">
              <PrescriptionUpload />
            </div>

            {/* Availability Checker & Cheaper Alternatives recommended */}
            <AvailabilityChecker />

            {/* About us & why choose us details */}
            <AboutAndWhy />

            {/* Patient reviews */}
            <div id="testimonials" className="scroll-mt-16">
              <Testimonials />
            </div>

            {/* Frequently Asked Questions */}
            <div id="faq" className="scroll-mt-16">
              <Faqs />
            </div>

            {/* Physical Address, Contact lines, Real Google Maps embed */}
            <div id="contact" className="scroll-mt-16">
              <ContactAndMap />
            </div>
          </div>
        ) : (
          /* cPanel Deployment Code view panel & file downloader */
          <div className="animate-in fade-in duration-500">
            <ExportPanel />
          </div>
        )}
      </main>

      {/* Footer Block */}
      <Footer />

      {/* Floating call, WhatsApp, and Scroll-To-Top controls */}
      <FloatingControls />
    </div>
  );
}

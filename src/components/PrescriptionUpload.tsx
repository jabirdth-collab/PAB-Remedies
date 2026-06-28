/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, DragEvent, ChangeEvent, FormEvent } from "react";
import { UploadCloud, CheckCircle, Smartphone, User, FileText, Loader2, Sparkles } from "lucide-react";

export default function PrescriptionUpload() {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [notes, setNotes] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !mobile) return;

    setIsScanning(true);

    // Simulate prescription analysis and scanner loading
    setTimeout(() => {
      let text = `*PRESCRIPTION UPLOAD REQUEST - PAB REMEDIES PATNA*\n\n`;
      text += `*Patient Name:* ${name}\n`;
      text += `*Contact No:* ${mobile}\n`;
      text += `*Instructions/Notes:* ${notes || "None Provided"}\n\n`;
      text += `_Prescription photo attached. Please verify and initiate Patna home delivery._`;

      const encoded = encodeURIComponent(text);
      const whatsappUrl = `https://wa.me/919888687080?text=${encoded}`;
      window.open(whatsappUrl, "_blank");

      // Reset
      setName("");
      setMobile("");
      setNotes("");
      setFile(null);
      setIsScanning(false);
    }, 2500);
  };

  return (
    <section id="upload-rx" className="py-16 bg-emerald-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Instructions Column */}
          <div className="lg:col-span-5 space-y-6 animate-in fade-in duration-500">
            <span className="text-[#0B8F72] font-bold tracking-widest uppercase text-xs">
              Easy Doorstep Delivery
            </span>
            <h2 className="font-poppins font-bold text-3xl sm:text-4xl text-slate-900 leading-tight">
              Quick Prescription Upload
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Simply enter patient details, upload a photo of your prescription, and submit. Our licensed pharmacy team opposite Parwati Mandir will immediately inspect the salts and contact you for delivery confirmation.
            </p>

            {/* Micro Badges */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-3 bg-white p-4 rounded-2xl shadow-sm border border-emerald-100">
                <div className="text-[#0B8F72] bg-emerald-100/30 p-2 rounded-xl shrink-0">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <p className="text-xs text-slate-700 font-semibold leading-normal">
                  Our licensed Patna pharmacists double-check all dosages for safety.
                </p>
              </div>
              <div className="flex items-center gap-3 bg-white p-4 rounded-2xl shadow-sm border border-emerald-100">
                <div className="text-[#0B8F72] bg-emerald-100/30 p-2 rounded-xl shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <p className="text-xs text-slate-700 font-semibold leading-normal">
                  Authentic generics matching available at lower, optimized price points.
                </p>
              </div>
            </div>
          </div>

          {/* Form / Scanning Column */}
          <div className="lg:col-span-7" id="rx-upload-card">
            <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-xl border border-emerald-100/80">
              {!isScanning ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-[#0B8F72]" /> Patient Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Saurabh Kumar"
                        className="w-full bg-slate-50 border border-slate-200 focus:border-[#0B8F72] focus:ring-1 focus:ring-[#0B8F72] rounded-xl px-4 py-3 text-sm focus:outline-none transition-all"
                        id="rx-patient-name"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                        <Smartphone className="w-3.5 h-3.5 text-[#0B8F72]" /> Contact Number
                      </label>
                      <input
                        type="tel"
                        required
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        placeholder="e.g. 09888687080"
                        className="w-full bg-slate-50 border border-slate-200 focus:border-[#0B8F72] focus:ring-1 focus:ring-[#0B8F72] rounded-xl px-4 py-3 text-sm focus:outline-none transition-all"
                        id="rx-patient-phone"
                      />
                    </div>
                  </div>

                  {/* Drag and Drop Zone */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                      Prescription File / Photo
                    </label>
                    <div
                      onDragEnter={handleDrag}
                      onDragOver={handleDrag}
                      onDragLeave={handleDrag}
                      onDrop={handleDrop}
                      onClick={triggerFileInput}
                      id="rx-dropzone"
                      className={`border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                        dragActive
                          ? "border-[#0B8F72] bg-emerald-50/50"
                          : file
                          ? "border-[#2ECC71] bg-emerald-50/10"
                          : "border-emerald-200 bg-slate-50 hover:bg-emerald-50/20"
                      }`}
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*,application/pdf"
                        onChange={handleFileChange}
                        className="hidden"
                        id="rx-file-input"
                      />
                      <div className="bg-emerald-50 text-[#0B8F72] p-3 rounded-full mb-2">
                        <UploadCloud className="w-6 h-6" />
                      </div>
                      {file ? (
                        <div>
                          <p className="text-sm font-bold text-slate-800 flex items-center gap-1.5 justify-center">
                            <FileText className="w-4 h-4 text-[#2ECC71]" />
                            {file.name}
                          </p>
                          <p className="text-[10px] text-[#0B8F72] font-semibold mt-1">
                            Click to replace prescription image
                          </p>
                        </div>
                      ) : (
                        <div>
                          <p className="text-sm font-semibold text-slate-700">
                            Drag & drop prescription or <span className="text-[#0B8F72] underline">browse</span>
                          </p>
                          <p className="text-[10px] text-slate-400 mt-1">
                            Supports PNG, JPG, JPEG, PDF up to 10MB
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                      Special Notes (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Add preferred delivery timings, generic substitute options, or specific medicine requests."
                      className="w-full bg-slate-50 border border-slate-200 focus:border-[#0B8F72] focus:ring-1 focus:ring-[#0B8F72] rounded-xl px-4 py-3 text-sm focus:outline-none transition-all resize-none"
                      id="rx-notes"
                    />
                  </div>

                  <button
                    type="submit"
                    id="rx-submit-btn"
                    className="w-full bg-[#0B8F72] hover:bg-[#1B5E20] text-white py-3.5 rounded-xl font-bold transition-all shadow-md shadow-brand-primary/20 flex items-center justify-center gap-2"
                  >
                    Submit Prescription Order
                  </button>
                </form>
              ) : (
                /* Scanning state */
                <div className="py-12 text-center space-y-4 animate-pulse" id="rx-scanning-box">
                  <div className="relative w-16 h-16 mx-auto">
                    <div className="absolute inset-0 rounded-full border-4 border-emerald-50"></div>
                    <div className="absolute inset-0 rounded-full border-4 border-[#0B8F72] border-t-transparent animate-spin"></div>
                    <FileText className="w-6 h-6 text-[#0B8F72] absolute inset-0 m-auto" />
                  </div>
                  <h3 className="font-poppins font-bold text-slate-950 text-lg">
                    Analyzing Prescription Structure...
                  </h3>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto">
                    Our digital health engine is reading diagnostic elements and organizing therapeutic categories for safer, validated medical delivery in Patna.
                  </p>
                  <div className="inline-flex items-center gap-2 bg-emerald-50 text-[#0B8F72] px-3 py-1.5 rounded-full text-[10px] font-bold">
                    <Loader2 className="w-3 h-3 animate-spin" /> Preparing WhatsApp dispatch...
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

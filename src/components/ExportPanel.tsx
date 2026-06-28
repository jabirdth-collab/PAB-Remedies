/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Copy, Check, Download, Code, FileCode, CheckCircle2 } from "lucide-react";
import { STANDALONE_HTML } from "../data";

export default function ExportPanel() {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"html" | "css" | "js">("html");

  const cssCode = `/* styles.css - Custom Overrides for PAB Remedies */
html {
  scroll-behavior: smooth;
}

.glass-nav {
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(11, 143, 114, 0.1);
}

.glass-card {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.4);
}

.pulse-ring {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% {
    transform: scale(0.95);
    box-shadow: 0 0 0 0 rgba(46, 204, 113, 0.7);
  }
  70% {
    transform: scale(1);
    box-shadow: 0 0 0 10px rgba(46, 204, 113, 0);
  }
  100% {
    transform: scale(0.95);
    box-shadow: 0 0 0 0 rgba(46, 204, 113, 0);
  }
}`;

  const jsCode = `// script.js - Interactive Scripts for PAB Remedies
document.addEventListener("DOMContentLoaded", () => {
  // Initialize icons
  lucide.createIcons();
  
  // Initialize animations
  AOS.init({
    duration: 800,
    once: true,
    easing: 'ease-out-quad',
  });
});`;

  const getCodeContent = () => {
    switch (activeTab) {
      case "html":
        return STANDALONE_HTML;
      case "css":
        return cssCode;
      case "js":
        return jsCode;
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getCodeContent());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadFile = (filename: string, text: string) => {
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDownloadAll = () => {
    // Let's download the unified self-contained index.html which has HTML, CSS, and JS all-in-one!
    // This is the absolute easiest, most foolproof way for them to upload a single file directly to cPanel
    // and have it run instantly with zero configurations!
    downloadFile("index.html", STANDALONE_HTML);
  };

  return (
    <section className="py-12 bg-slate-900 text-white min-h-[80vh]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Intro */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 bg-[#0B8F72]/20 text-[#2ECC71] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <CheckCircle2 className="w-4 h-4" /> cPanel Deployment Hub
          </div>
          <h2 className="font-poppins font-bold text-3xl text-white">
            1-Click cPanel Ready Files
          </h2>
          <p className="text-slate-400 text-sm mt-3">
            Your premium pharmacy website is 100% ready for hosting. Click <strong>"Download cPanel Deployment Code"</strong> to download a fully responsive, super fast static file! No build step, no npm setup needed. Just upload to <code>public_html</code>!
          </p>
        </div>

        {/* Quick actions box */}
        <div className="flex flex-col sm:flex-row justify-between items-center bg-slate-800 p-5 rounded-2xl border border-slate-700/60 mb-8 gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-[#0B8F72] text-white p-2.5 rounded-xl">
              <Code className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-poppins font-semibold text-sm">Self-Contained index.html</h3>
              <p className="text-slate-400 text-xs mt-0.5">
                Contains complete responsive layout, Lucide-icons, and fully configured forms.
              </p>
            </div>
          </div>

          <div className="flex gap-2 w-full sm:w-auto">
            <button
              onClick={handleCopy}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 border border-slate-600 hover:border-white px-5 py-3 rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-[#2ECC71]" /> : <Copy className="w-4 h-4" />}
              {copied ? "Copied!" : "Copy Code"}
            </button>
            <button
              onClick={handleDownloadAll}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 bg-[#0B8F72] hover:bg-[#1B5E20] text-white px-6 py-3 rounded-xl text-xs font-bold transition-all shadow-md cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Download cPanel Deploy Code
            </button>
          </div>
        </div>

        {/* Tab Code Box */}
        <div className="bg-slate-950 rounded-3xl border border-slate-800 overflow-hidden shadow-2xl">
          {/* Tabs header */}
          <div className="flex justify-between items-center bg-slate-900 px-6 py-3 border-b border-slate-800">
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setActiveTab("html")}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === "html" ? "bg-slate-800 text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                <FileCode className="w-3.5 h-3.5" />
                index.html
              </button>
              <button
                onClick={() => setActiveTab("css")}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === "css" ? "bg-slate-800 text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                <Code className="w-3.5 h-3.5" />
                styles.css
              </button>
              <button
                onClick={() => setActiveTab("js")}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === "js" ? "bg-slate-800 text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                <Code className="w-3.5 h-3.5" />
                script.js
              </button>
            </div>
            <span className="text-[10px] text-slate-500 font-mono tracking-wider">
              EDITABLE / COPYABLE SOURCE CODE
            </span>
          </div>

          {/* Code Body */}
          <div className="p-6 overflow-x-auto max-h-[500px] scrollbar-thin scrollbar-thumb-slate-800">
            <pre className="font-mono text-xs text-emerald-400 leading-relaxed whitespace-pre">
              <code>{getCodeContent()}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}

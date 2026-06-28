/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Medicine, Testimonial, FAQItem } from "./types";

export const MEDICINE_CATALOG: Medicine[] = [
  {
    id: "med-1",
    name: "Calpol 650mg",
    category: "OTC Medicines",
    price: 32,
    mrp: 35,
    packSize: "15 Tablets",
    inStock: true,
    requiresPrescription: false,
    manufacturer: "GSK Pharmaceuticals",
    alternatives: ["Dolo 650mg", "Pacimol 650mg", "Paracip 650mg"]
  },
  {
    id: "med-2",
    name: "Glycomet 500mg",
    category: "Diabetes",
    price: 54,
    mrp: 60,
    packSize: "10 Tablets",
    inStock: true,
    requiresPrescription: true,
    manufacturer: "USV Private Ltd",
    alternatives: ["Metformin 500mg", "Obimet 500mg", "Met SMALL 500mg"]
  },
  {
    id: "med-3",
    name: "Pantocid 40mg",
    category: "Prescription Medicines",
    price: 135,
    mrp: 152,
    packSize: "15 Tablets",
    inStock: true,
    requiresPrescription: true,
    manufacturer: "Sun Pharma",
    alternatives: ["Pan 40mg", "Pantosec 40mg", "Pantodac 40mg"]
  },
  {
    id: "med-4",
    name: "Lipvas 10mg",
    category: "Heart Care",
    price: 110,
    mrp: 125,
    packSize: "15 Tablets",
    inStock: true,
    requiresPrescription: true,
    manufacturer: "Cipla Ltd",
    alternatives: ["Atorva 10mg", "Storvas 10mg", "Tonact 10mg"]
  },
  {
    id: "med-5",
    name: "Shelcal 500mg",
    category: "Nutrition",
    price: 120,
    mrp: 132,
    packSize: "15 Tablets",
    inStock: true,
    requiresPrescription: false,
    manufacturer: "Torrent Pharmaceuticals",
    alternatives: ["Cipcal 500mg", "Gemcal", "Calcium Sandoz"]
  },
  {
    id: "med-6",
    name: "Himalaya Liv.52 DS",
    category: "Ayurvedic",
    price: 170,
    mrp: 180,
    packSize: "60 Tablets",
    inStock: true,
    requiresPrescription: false,
    manufacturer: "The Himalaya Drug Company",
    alternatives: ["Liveril", "Livo-Z", "Hepano"]
  },
  {
    id: "med-7",
    name: "Becosules Capsules",
    category: "Nutrition",
    price: 45,
    mrp: 50,
    packSize: "20 Capsules",
    inStock: true,
    requiresPrescription: false,
    manufacturer: "Pfizer Ltd",
    alternatives: ["Autrin", "Cobadex Forte", "Surbex Gold"]
  },
  {
    id: "med-8",
    name: "Telma 40mg",
    category: "Heart Care",
    price: 215,
    mrp: 235,
    packSize: "30 Tablets",
    inStock: true,
    requiresPrescription: true,
    manufacturer: "Glenmark Pharmaceuticals",
    alternatives: ["Telmisartan 40mg", "Telsar 40mg", "Telmikind 40mg"]
  },
  {
    id: "med-9",
    name: "Volini Pain Relief Spray",
    category: "Personal Care",
    price: 145,
    mrp: 160,
    packSize: "55g Spray",
    inStock: true,
    requiresPrescription: false,
    manufacturer: "Sun Pharma",
    alternatives: ["Moov Spray", "Omnigel Spray", "Relispray"]
  },
  {
    id: "med-10",
    name: "Baby Dove Rich Moisture Soap",
    category: "Baby Care",
    price: 82,
    mrp: 90,
    packSize: "75g Soap Bar",
    inStock: true,
    requiresPrescription: false,
    manufacturer: "Unilever",
    alternatives: ["Himalaya Baby Soap", "Sebamed Baby Cleansing Bar"]
  },
  {
    id: "med-11",
    name: "Cetcip 10mg",
    category: "OTC Medicines",
    price: 18,
    mrp: 20,
    packSize: "10 Tablets",
    inStock: true,
    requiresPrescription: false,
    manufacturer: "Cipla Ltd",
    alternatives: ["Alerid 10mg", "Okacet 10mg", "Zyrtec 10mg"]
  },
  {
    id: "med-12",
    name: "Accu-Chek Active Test Strips",
    category: "Medical Devices",
    price: 975,
    mrp: 1045,
    packSize: "50 Strips",
    inStock: true,
    requiresPrescription: false,
    manufacturer: "Roche Diagnostics",
    alternatives: ["OneTouch Select Strips", "Contour Plus Strips"]
  },
  {
    id: "med-13",
    name: "Amoxyclav 625 Duo",
    category: "Prescription Medicines",
    price: 201,
    mrp: 223,
    packSize: "10 Tablets",
    inStock: true,
    requiresPrescription: true,
    manufacturer: "Alkem Laboratories",
    alternatives: ["Moxikind-CV 625", "Augmentin 625 Duo", "Clavam 625"]
  },
  {
    id: "med-14",
    name: "Vicks Vaporub",
    category: "Personal Care",
    price: 155,
    mrp: 165,
    packSize: "50g Tub",
    inStock: true,
    requiresPrescription: false,
    manufacturer: "Procter & Gamble",
    alternatives: ["Amrutanjan Balm", "Zandu Balm"]
  },
  {
    id: "med-15",
    name: "Omee Capsule",
    category: "OTC Medicines",
    price: 58,
    mrp: 65,
    packSize: "20 Capsules",
    inStock: true,
    requiresPrescription: false,
    manufacturer: "Alkem Laboratories",
    alternatives: ["Omeprazole 20mg", "Ocid 20mg", "Lomac 20mg"]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-1",
    name: "Saurabh Kumar Singh",
    location: "Kankarbagh, Patna",
    rating: 5,
    comment: "I've been ordering all emergency medicines for my grandmother from PAB Remedies. Their 45-minute delivery in Patna is unmatched! Very helpful staff who even suggest affordable generic substitutions.",
    date: "12 June 2026",
    verified: true
  },
  {
    id: "t-2",
    name: "Priyanka Roy",
    location: "Machuatoli, Patna",
    rating: 5,
    comment: "Located right opposite Parwati Mandir, they are my go-to medical store. Extremely genuine medicines, and they gave me a neat discount on my monthly diabetes prescription. Highly recommended!",
    date: "25 May 2026",
    verified: true
  },
  {
    id: "t-3",
    name: "Dr. Alok Vardhan",
    location: "Rajendra Nagar, Patna",
    rating: 5,
    comment: "As a practicing physician, I always recommend PAB Remedies to my patients for authentic surgical products and prescription medicines. Their stock level is exceptional—rare medicines are easily available.",
    date: "04 April 2026",
    verified: true
  },
  {
    id: "t-4",
    name: "Ramesh Pathak",
    location: "Dujra, Patna",
    rating: 4.8,
    comment: "Excellent doorstep delivery! I uploaded my prescription via their WhatsApp, and they delivered the baby food and cardiac medicines within 30 minutes. The pharmacist was very courteous.",
    date: "18 June 2026",
    verified: true
  },
  {
    id: "t-5",
    name: "Anjali Sinha",
    location: "Boring Road, Patna",
    rating: 5,
    comment: "Great customer service! I tried several pharmacies for an imported skin lotion, but only PAB Remedies had it in stock. Their prices are very reasonable and they maintain 100% original stock.",
    date: "02 June 2026",
    verified: true
  },
  {
    id: "t-6",
    name: "Amitesh Pandey",
    location: "Mahendru, Patna",
    rating: 4.9,
    comment: "Convenient availability and quick response over WhatsApp. PAB Remedies makes uploading prescriptions and getting deliveries smooth. Their physical shop is also very spacious and clean.",
    date: "15 June 2026",
    verified: true
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "How can I order medicines online from PAB Remedies?",
    answer: "You can easily order by searching for medicines in our catalog and adding them to your cart, or by uploading your prescription through our 'Upload Prescription' form. Once submitted, our team will instantly verify it and contact you via phone or WhatsApp to confirm your delivery."
  },
  {
    question: "Do you deliver all over Patna? What are the charges?",
    answer: "Yes, we offer fast home delivery across all major locations in Patna, including Machuatoli, Kankarbagh, Boring Road, Rajendra Nagar, Mahendru, and more. Delivery is FREE for orders above ₹500. For orders below ₹500, a nominal charge of ₹30 is applicable."
  },
  {
    question: "How fast will my medicines be delivered?",
    answer: "Local deliveries within Machuatoli, Dujra, and surrounding areas are completed within 30-45 minutes. For other areas in Patna, we deliver on the same day, typically within 1 to 2 hours of order confirmation."
  },
  {
    question: "Is PAB Remedies open 24x7 for emergencies?",
    answer: "Yes, our medical shop opposite Parwati Mandir is open 24x7 for all medical requirements and emergencies. You can also call our emergency hotline at 09888687080 or message us on WhatsApp anytime."
  },
  {
    question: "Can I buy prescription-only medicines without a prescription?",
    answer: "No, Schedule H and other prescription-only medicines strictly require a valid doctor's prescription. You can upload your prescription on our website or show it to our delivery partner at the time of delivery."
  },
  {
    question: "Are the medicines sold by PAB Remedies 100% genuine?",
    answer: "Absolutely. We procure all our medicines directly from authorized company distributors and reputable pharmaceutical manufacturers. We adhere to rigid cold-chain maintenance standards and verify batch details thoroughly."
  },
  {
    question: "Do you offer generic substitutes for branded medicines?",
    answer: "Yes, we promote affordable healthcare. If requested, our licensed and experienced pharmacists can suggest high-quality, WHO-GMP certified generic substitutes that have the exact same active ingredients, saving you up to 50-70% on your medical bills."
  },
  {
    question: "What categories of products are available at your Patna store?",
    answer: "We are a full-service medical store stocking Prescription Drugs, OTC medicines, Diabetes care, Cardiac medicines, Baby care, Women's care, Personal hygiene, Skin & Hair care, Ayurvedic/Herbal supplements, Surgical items, and Medical devices like BP/sugar monitors."
  },
  {
    question: "What payment methods do you accept for home delivery?",
    answer: "We offer maximum flexibility. You can pay via UPI (PhonePe, GPay, Paytm), Credit/Debit cards, Net Banking, or cash on delivery (COD) once your parcel arrives securely at your doorstep."
  },
  {
    question: "How do I check the availability of a specific medicine?",
    answer: "You can search for the medicine using our 'Medicine Search' bar above, use our 'Medicine Availability Check' form on this page, or simply send a photo of your medicine strip/box to our WhatsApp at +91 9888687080 for instant verification."
  }
];

export const STANDALONE_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>PAB REMEDIES - Chemists Shop & Medical Store in Patna | 24x7 Home Delivery</title>
  
  <!-- SEO Meta Tags -->
  <meta name="description" content="PAB Remedies is Patna's trusted 24x7 medical store and chemist opposite Parwati Mandir, Machuatoli. Genuine medicines, prescription uploads, and fast home delivery.">
  <meta name="keywords" content="medical store patna, pharmacy patna, pab remedies, chemist machuatoli, medicine home delivery patna, 24x7 medical shop patna, online medicine patna">
  <meta name="author" content="PAB Remedies">
  
  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="website">
  <meta property="og:title" content="PAB REMEDIES - Premium 24x7 Medical Store in Patna">
  <meta property="og:description" content="Get 100% genuine medicines, easy prescription uploads, and fast home delivery. Located at Machuatoli, Patna. Open 24/7.">
  <meta property="og:image" content="https://images.unsplash.com/photo-1586015555751-63bb77f4322a?q=80&w=1200&auto=format&fit=crop">
  
  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="PAB REMEDIES - Premium 24x7 Medical Store in Patna">
  <meta name="twitter:description" content="Get genuine medicines delivered in Patna. Online prescription uploads and 24x7 emergency support.">
  
  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
  
  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  
  <!-- Lucide Icons (FontAwesome alternative for premium look) -->
  <script src="https://unpkg.com/lucide@latest"></script>
  
  <!-- AOS Animation CSS -->
  <link rel="stylesheet" href="https://unpkg.com/aos@next/dist/aos.css" />
  
  <!-- Custom Tailwind Config for Theme Colors -->
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            brand: {
              primary: '#0B8F72',
              secondary: '#1B5E20',
              accent: '#2ECC71',
              bg: '#F8FCFB',
            }
          },
          fontFamily: {
            sans: ['Inter', 'sans-serif'],
            poppins: ['Poppins', 'sans-serif'],
          }
        }
      }
    }
  </script>

  <style>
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
    }
    
    /* Scrollbar Styling */
    ::-webkit-scrollbar {
      width: 8px;
    }
    ::-webkit-scrollbar-track {
      background: #F8FCFB;
    }
    ::-webkit-scrollbar-thumb {
      background: #0B8F72;
      border-radius: 4px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: #1B5E20;
    }
  </style>

  <!-- Schema Markup / Structured Data -->
  <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Pharmacy",
      "name": "PAB REMEDIES",
      "image": "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?q=80&w=1200&auto=format&fit=crop",
      "@id": "https://wa.me/919888687080",
      "url": "https://wa.me/919888687080",
      "telephone": "09888687080",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Shop No.1, Arya Kumar Road, Opposite Parwati Mandir, Machuatoli, Dujra Diara",
        "addressLocality": "Patna",
        "addressRegion": "Bihar",
        "postalCode": "800004",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 25.6128,
        "longitude": 85.1481
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "00:00",
        "closes": "23:59"
      },
      "sameAs": []
    }
  </script>
</head>
<body class="bg-brand-bg font-sans text-slate-800 antialiased overflow-x-hidden">

  <!-- TOP EMERGENCY BAR -->
  <div class="bg-red-600 text-white py-2.5 px-4 text-center text-sm font-medium z-50 relative overflow-hidden shadow-md">
    <div class="max-w-7xl mx-auto flex flex-col sm:flex-row justify-center items-center gap-2 sm:gap-6">
      <span class="flex items-center gap-1.5 animate-pulse">
        <span class="w-2 h-2 rounded-full bg-white"></span>
        <strong class="font-bold">EMERGENCY SUPPORT:</strong> 24x7 Medicine Delivery Available in Patna!
      </span>
      <div class="flex items-center gap-4">
        <a href="tel:09888687080" class="hover:underline flex items-center gap-1 font-semibold">
          <i data-lucide="phone-call" class="w-4 h-4"></i> Call: 09888687080
        </a>
        <a href="https://wa.me/919888687080" target="_blank" class="hover:underline flex items-center gap-1 font-semibold text-green-200">
          <i data-lucide="message-square" class="w-4 h-4"></i> WhatsApp Order
        </a>
      </div>
    </div>
  </div>

  <!-- STICKY HEADER -->
  <header class="sticky top-0 z-40 glass-nav transition-all duration-300">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
      <!-- Logo -->
      <a href="#" class="flex items-center gap-3 group">
        <div class="bg-brand-primary text-white p-2.5 rounded-xl shadow-md group-hover:scale-105 transition-transform">
          <i data-lucide="cross" class="w-6 h-6 animate-spin-slow"></i>
        </div>
        <div>
          <span class="font-poppins font-bold text-xl sm:text-2xl text-slate-900 tracking-tight flex items-center gap-1.5">
            PAB REMEDIES
            <span class="flex h-2.5 w-2.5 relative">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-accent"></span>
            </span>
          </span>
          <p class="text-[10px] text-brand-primary tracking-widest uppercase font-semibold">Chemists & Medical Store</p>
        </div>
      </a>

      <!-- Desktop Nav -->
      <nav class="hidden md:flex items-center gap-8 font-medium">
        <a href="#home" class="text-brand-primary hover:text-brand-secondary transition-colors">Home</a>
        <a href="#services" class="text-slate-600 hover:text-brand-primary transition-colors">Services</a>
        <a href="#categories" class="text-slate-600 hover:text-brand-primary transition-colors">Medicines</a>
        <a href="#upload" class="text-slate-600 hover:text-brand-primary transition-colors">Upload Prescription</a>
        <a href="#about" class="text-slate-600 hover:text-brand-primary transition-colors">About</a>
        <a href="#contact" class="text-slate-600 hover:text-brand-primary transition-colors">Contact</a>
      </nav>

      <!-- CTA Buttons -->
      <div class="hidden lg:flex items-center gap-4">
        <a href="tel:09888687080" class="flex items-center gap-2 border border-brand-primary text-brand-primary px-4 py-2 rounded-xl font-semibold hover:bg-brand-primary hover:text-white transition-all">
          <i data-lucide="phone" class="w-4 h-4"></i> Call Store
        </a>
        <a href="#upload" class="bg-brand-primary text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-brand-secondary transition-all shadow-md shadow-brand-primary/20">
          Upload Rx
        </a>
      </div>

      <!-- Mobile Menu Toggle -->
      <button onclick="toggleMobileMenu()" class="md:hidden text-slate-700 hover:text-brand-primary p-2">
        <i data-lucide="menu" id="menu-icon" class="w-6 h-6"></i>
      </button>
    </div>

    <!-- Mobile Menu -->
    <div id="mobile-menu" class="hidden md:hidden bg-white/95 backdrop-blur-md border-t border-slate-100 py-4 px-6 space-y-4 shadow-lg absolute w-full left-0">
      <a href="#home" onclick="toggleMobileMenu()" class="block text-brand-primary font-medium py-2">Home</a>
      <a href="#services" onclick="toggleMobileMenu()" class="block text-slate-700 hover:text-brand-primary font-medium py-2">Services</a>
      <a href="#categories" onclick="toggleMobileMenu()" class="block text-slate-700 hover:text-brand-primary font-medium py-2">Medicines</a>
      <a href="#upload" onclick="toggleMobileMenu()" class="block text-slate-700 hover:text-brand-primary font-medium py-2">Upload Prescription</a>
      <a href="#about" onclick="toggleMobileMenu()" class="block text-slate-700 hover:text-brand-primary font-medium py-2">About Us</a>
      <a href="#contact" onclick="toggleMobileMenu()" class="block text-slate-700 hover:text-brand-primary font-medium py-2">Contact</a>
      <div class="pt-4 flex flex-col gap-3">
        <a href="tel:09888687080" class="flex items-center justify-center gap-2 border border-brand-primary text-brand-primary py-2.5 rounded-xl font-semibold">
          <i data-lucide="phone" class="w-4 h-4"></i> Call Now
        </a>
        <a href="#upload" onclick="toggleMobileMenu()" class="flex items-center justify-center gap-2 bg-brand-primary text-white py-2.5 rounded-xl font-semibold">
          <i data-lucide="upload" class="w-4 h-4"></i> Upload Prescription
        </a>
      </div>
    </div>
  </header>

  <!-- HERO SECTION -->
  <section id="home" class="relative pt-10 pb-20 md:py-28 overflow-hidden">
    <!-- Light Ambient Background glow -->
    <div class="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-primary/5 rounded-full blur-3xl -z-10"></div>
    <div class="absolute top-10 right-10 w-[300px] h-[300px] bg-brand-accent/5 rounded-full blur-3xl -z-10"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid lg:grid-cols-12 gap-12 items-center">
        <!-- Hero Text -->
        <div class="lg:col-span-7 space-y-8" data-aos="fade-right">
          <div class="inline-flex items-center gap-2 bg-emerald-50 text-brand-primary px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider border border-emerald-100/50">
            <span class="w-2 h-2 rounded-full bg-brand-accent animate-ping"></span>
            Patna's Premium Chemist Store
          </div>
          
          <h1 class="font-poppins font-bold text-4xl sm:text-5xl lg:text-6xl text-slate-900 leading-tight">
            Trusted Medical Store in <span class="text-brand-primary">Patna</span>
          </h1>
          
          <p class="text-slate-600 text-lg md:text-xl leading-relaxed max-w-2xl">
            Established opposite Parwati Mandir, Machuatoli. We provide 100% genuine medicines, reliable 24x7 emergency service, professional consultation, and lightning-fast home delivery right to your doorstep.
          </p>

          <!-- Status Ticker inside Hero -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 border-t border-slate-200/60">
            <div>
              <p class="text-brand-primary font-bold text-lg sm:text-xl">24x7</p>
              <p class="text-xs text-slate-500 font-medium">Availability</p>
            </div>
            <div>
              <p class="text-brand-primary font-bold text-lg sm:text-xl">100%</p>
              <p class="text-xs text-slate-500 font-medium">Genuine Meds</p>
            </div>
            <div>
              <p class="text-brand-primary font-bold text-lg sm:text-xl">30-45 Mins</p>
              <p class="text-xs text-slate-500 font-medium">Home Delivery</p>
            </div>
            <div>
              <p class="text-brand-primary font-bold text-lg sm:text-xl">4.9 ★</p>
              <p class="text-xs text-slate-500 font-medium">Customer Rating</p>
            </div>
          </div>

          <!-- Hero CTA Buttons -->
          <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
            <a href="tel:09888687080" class="flex items-center justify-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-xl font-semibold hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10">
              <i data-lucide="phone-call" class="w-5 h-5"></i> Call Now
            </a>
            <a href="#upload" class="flex items-center justify-center gap-2 bg-brand-primary text-white px-8 py-4 rounded-xl font-semibold hover:bg-brand-secondary transition-all shadow-lg shadow-brand-primary/25">
              <i data-lucide="file-text" class="w-5 h-5"></i> Upload Prescription
            </a>
          </div>
        </div>

        <!-- Hero Illustration / Image Card -->
        <div class="lg:col-span-5 relative" data-aos="fade-left">
          <div class="relative mx-auto max-w-[400px] lg:max-w-none">
            <!-- Backdrop Card Glow -->
            <div class="absolute inset-0 bg-gradient-to-tr from-brand-primary to-brand-accent rounded-3xl opacity-10 blur-xl rotate-6 scale-105"></div>
            
            <!-- Real Premium Pharmacy Photo Placeholder -->
            <div class="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img src="https://images.unsplash.com/photo-1607619056574-7b8f30413736?q=80&w=600&auto=format&fit=crop" 
                   alt="PAB Remedies Store Patna" 
                   referrerpolicy="no-referrer"
                   class="w-full h-[350px] lg:h-[450px] object-cover hover:scale-105 transition-transform duration-700">
              
              <!-- Floating Pill Card on Hero Image -->
              <div class="absolute bottom-6 left-6 right-6 glass-card p-4 rounded-2xl flex items-center gap-4 border border-white/60">
                <div class="bg-brand-primary text-white p-3 rounded-xl">
                  <i data-lucide="shield-check" class="w-6 h-6"></i>
                </div>
                <div>
                  <h4 class="font-bold text-slate-950 text-sm">Govt. Licensed Chemists</h4>
                  <p class="text-xs text-slate-600">Regulated and standard medicine pricing</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- FEATURES BAR -->
  <section class="bg-brand-primary text-white py-12 relative z-10 shadow-lg">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        <div class="space-y-2 flex flex-col items-center" data-aos="zoom-in" data-aos-delay="100">
          <div class="bg-white/10 p-3 rounded-full mb-2"><i data-lucide="badge-check" class="w-6 h-6"></i></div>
          <h3 class="font-poppins font-semibold text-lg">Genuine Medicines</h3>
          <p class="text-emerald-100 text-xs">Direct from manufacturers</p>
        </div>
        <div class="space-y-2 flex flex-col items-center" data-aos="zoom-in" data-aos-delay="200">
          <div class="bg-white/10 p-3 rounded-full mb-2"><i data-lucide="truck" class="w-6 h-6"></i></div>
          <h3 class="font-poppins font-semibold text-lg">Fast Doorstep Delivery</h3>
          <p class="text-emerald-100 text-xs">Within 30-45 mins in Patna</p>
        </div>
        <div class="space-y-2 flex flex-col items-center" data-aos="zoom-in" data-aos-delay="300">
          <div class="bg-white/10 p-3 rounded-full mb-2"><i data-lucide="clock" class="w-6 h-6"></i></div>
          <h3 class="font-poppins font-semibold text-lg">24/7 Availability</h3>
          <p class="text-emerald-100 text-xs">Always open for emergencies</p>
        </div>
        <div class="space-y-2 flex flex-col items-center" data-aos="zoom-in" data-aos-delay="400">
          <div class="bg-white/10 p-3 rounded-full mb-2"><i data-lucide="sparkles" class="w-6 h-6"></i></div>
          <h3 class="font-poppins font-semibold text-lg">Affordable Prices</h3>
          <p class="text-emerald-100 text-xs">Discounts on monthly refills</p>
        </div>
      </div>
    </div>
  </section>

  <!-- SERVICES SECTION -->
  <section id="services" class="py-20 bg-slate-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center max-w-3xl mx-auto mb-16" data-aos="fade-up">
        <span class="text-brand-primary font-bold tracking-widest uppercase text-xs">What We Offer</span>
        <h2 class="font-poppins font-bold text-3xl sm:text-4xl text-slate-900 mt-2">Comprehensive Healthcare Services</h2>
        <p class="text-slate-500 mt-4 text-base">We are more than just a regular medical counter. Experience professional healthcare services designed to make buying medicines simple and cost-effective.</p>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <!-- Service 1 -->
        <div class="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all border border-slate-100 group" data-aos="fade-up" data-aos-delay="100">
          <div class="bg-emerald-50 text-brand-primary p-4 rounded-xl w-fit group-hover:bg-brand-primary group-hover:text-white transition-colors">
            <i data-lucide="file-up" class="w-6 h-6"></i>
          </div>
          <h3 class="font-poppins font-bold text-xl text-slate-900 mt-6 mb-3">Prescription Upload</h3>
          <p class="text-slate-500 text-sm leading-relaxed">Simply snap a picture of your prescription and upload it here or via WhatsApp. Our certified pharmacists will read it, call you, pack the medicines, and dispatch them.</p>
        </div>

        <!-- Service 2 -->
        <div class="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all border border-slate-100 group" data-aos="fade-up" data-aos-delay="200">
          <div class="bg-emerald-50 text-brand-primary p-4 rounded-xl w-fit group-hover:bg-brand-primary group-hover:text-white transition-colors">
            <i data-lucide="package" class="w-6 h-6"></i>
          </div>
          <h3 class="font-poppins font-bold text-xl text-slate-900 mt-6 mb-3">Home Delivery</h3>
          <p class="text-slate-500 text-sm leading-relaxed">Get medicines delivered directly to your home. We use insulated, temperature-safe packaging to ensure that heat-sensitive items like insulin remain absolutely secure.</p>
        </div>

        <!-- Service 3 -->
        <div class="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all border border-slate-100 group" data-aos="fade-up" data-aos-delay="300">
          <div class="bg-emerald-50 text-brand-primary p-4 rounded-xl w-fit group-hover:bg-brand-primary group-hover:text-white transition-colors">
            <i data-lucide="activity" class="w-6 h-6"></i>
          </div>
          <h3 class="font-poppins font-bold text-xl text-slate-900 mt-6 mb-3">Health & OTC Products</h3>
          <p class="text-slate-500 text-sm leading-relaxed">Wide catalog of over-the-counter (OTC) products, health monitors, vitamins, baby hygiene, medical diagnostic tools, and surgical appliances readily in stock.</p>
        </div>

        <!-- Service 4 -->
        <div class="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all border border-slate-100 group" data-aos="fade-up" data-aos-delay="100">
          <div class="bg-emerald-50 text-brand-primary p-4 rounded-xl w-fit group-hover:bg-brand-primary group-hover:text-white transition-colors">
            <i data-lucide="heart" class="w-6 h-6"></i>
          </div>
          <h3 class="font-poppins font-bold text-xl text-slate-900 mt-6 mb-3">Generic Substitution</h3>
          <p class="text-slate-500 text-sm leading-relaxed">Want to save up to 70%? Ask our team for authentic generic substitutes with identical active molecules. We strictly sell high-standard generic drugs from Top-10 pharma labs.</p>
        </div>

        <!-- Service 5 -->
        <div class="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all border border-slate-100 group" data-aos="fade-up" data-aos-delay="200">
          <div class="bg-emerald-50 text-brand-primary p-4 rounded-xl w-fit group-hover:bg-brand-primary group-hover:text-white transition-colors">
            <i data-lucide="phone-call" class="w-6 h-6"></i>
          </div>
          <h3 class="font-poppins font-bold text-xl text-slate-900 mt-6 mb-3">Emergency Meds Check</h3>
          <p class="text-slate-500 text-sm leading-relaxed">Need a rare life-saving medicine? Call us directly. If we don't have it in stock, our extensive Patna distributor network allows us to procure it within a couple of hours.</p>
        </div>

        <!-- Service 6 -->
        <div class="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all border border-slate-100 group" data-aos="fade-up" data-aos-delay="300">
          <div class="bg-emerald-50 text-brand-primary p-4 rounded-xl w-fit group-hover:bg-brand-primary group-hover:text-white transition-colors">
            <i data-lucide="calendar" class="w-6 h-6"></i>
          </div>
          <h3 class="font-poppins font-bold text-xl text-slate-900 mt-6 mb-3">Monthly Refill Program</h3>
          <p class="text-slate-500 text-sm leading-relaxed">Never run out of essential blood pressure, cardiac, or sugar medicines. Register with us and get automated reminders and timely doorstep deliveries every single month.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- INTERACTIVE SEARCH & CATALOGUE -->
  <section id="categories" class="py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center max-w-3xl mx-auto mb-12">
        <span class="text-brand-primary font-bold tracking-widest uppercase text-xs">Direct Ordering</span>
        <h2 class="font-poppins font-bold text-3xl sm:text-4xl text-slate-900 mt-2">Browse & Search Medicines</h2>
        <p class="text-slate-500 mt-4">Search authentic medical products, view standard prices, and add directly to your WhatsApp order sheet instantly.</p>
      </div>

      <!-- Real-Time Search Bar -->
      <div class="max-w-xl mx-auto mb-10">
        <div class="relative flex items-center bg-brand-bg rounded-2xl p-1 shadow-sm border border-brand-primary/20">
          <i data-lucide="search" class="w-5 h-5 text-slate-400 ml-4"></i>
          <input type="text" id="catalog-search" oninput="filterCatalog()" placeholder="Search Calpol, Glycomet, Shelcal..." class="w-full bg-transparent border-0 px-4 py-3 focus:outline-none text-slate-800 text-sm placeholder:text-slate-400">
          <button class="bg-brand-primary hover:bg-brand-secondary text-white text-xs font-semibold px-5 py-3.5 rounded-xl transition-all">
            Search
          </button>
        </div>
      </div>

      <!-- Quick Categories Tab Filters -->
      <div class="flex flex-wrap justify-center gap-2 mb-10 overflow-x-auto pb-2">
        <button onclick="filterCategory('All')" class="cat-tab-btn active bg-brand-primary text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full shadow-sm transition-all border border-brand-primary/10">All Medicines</button>
        <button onclick="filterCategory('Prescription Medicines')" class="cat-tab-btn bg-white hover:bg-emerald-50 text-slate-700 text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full transition-all border border-slate-200">Prescriptions</button>
        <button onclick="filterCategory('OTC Medicines')" class="cat-tab-btn bg-white hover:bg-emerald-50 text-slate-700 text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full transition-all border border-slate-200">OTC medicines</button>
        <button onclick="filterCategory('Diabetes')" class="cat-tab-btn bg-white hover:bg-emerald-50 text-slate-700 text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full transition-all border border-slate-200">Diabetes Care</button>
        <button onclick="filterCategory('Heart Care')" class="cat-tab-btn bg-white hover:bg-emerald-50 text-slate-700 text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full transition-all border border-slate-200">Cardiac</button>
        <button onclick="filterCategory('Nutrition')" class="cat-tab-btn bg-white hover:bg-emerald-50 text-slate-700 text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full transition-all border border-slate-200">Nutrition & Vitamin</button>
        <button onclick="filterCategory('Personal Care')" class="cat-tab-btn bg-white hover:bg-emerald-50 text-slate-700 text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full transition-all border border-slate-200">Personal Care</button>
      </div>

      <!-- Dynamic Catalog Grid -->
      <div id="catalog-grid" class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <!-- JS inserts catalog cards here -->
      </div>

      <!-- Cart Bottom Alert (Sticky simulation on desktop) -->
      <div id="cart-drawer" class="fixed bottom-6 left-6 right-6 md:left-auto md:right-8 md:w-[380px] bg-slate-950 text-white rounded-2xl shadow-2xl p-5 border border-slate-800 z-50 transform translate-y-28 opacity-0 pointer-events-none transition-all duration-300">
        <div class="flex items-center justify-between border-b border-slate-800 pb-3">
          <span class="font-poppins font-bold text-sm tracking-wide uppercase flex items-center gap-2">
            <i data-lucide="shopping-bag" class="w-4 h-4 text-brand-accent"></i> My WhatsApp Order Card
          </span>
          <button onclick="closeCart()" class="text-slate-400 hover:text-white p-1 rounded-full"><i data-lucide="x" class="w-4 h-4"></i></button>
        </div>
        <div id="cart-items" class="max-h-40 overflow-y-auto py-3 space-y-2 text-xs">
          <!-- Cart items loaded here -->
        </div>
        <div class="border-t border-slate-800 pt-3">
          <div class="flex justify-between items-center text-sm mb-4">
            <span class="text-slate-400">Total Price:</span>
            <span id="cart-total" class="font-bold text-brand-accent">₹0</span>
          </div>
          <button onclick="sendCartToWhatsApp()" class="w-full bg-brand-primary hover:bg-brand-secondary text-white py-2.5 rounded-xl font-semibold text-xs transition-all flex items-center justify-center gap-2">
            <i data-lucide="message-square" class="w-4 h-4"></i> Submit Order on WhatsApp
          </button>
        </div>
      </div>
    </div>
  </section>

  <!-- UPLOAD PRESCRIPTION SECTION -->
  <section id="upload" class="py-20 bg-emerald-50 relative">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid lg:grid-cols-12 gap-12 items-center">
        <!-- Form Info -->
        <div class="lg:col-span-5 space-y-6" data-aos="fade-right">
          <span class="text-brand-primary font-bold tracking-widest uppercase text-xs">Easy Online Upload</span>
          <h2 class="font-poppins font-bold text-3xl sm:text-4xl text-slate-900 leading-tight">Quick Prescription Upload</h2>
          <p class="text-slate-600">
            Skip long queues. Upload your doctor's prescription safely here. Our pharmacy experts will immediately inspect, verify items, call you to confirm generic substitutes (if requested), and dispatch them.
          </p>

          <div class="space-y-4">
            <div class="flex items-center gap-3 bg-white p-3.5 rounded-xl shadow-sm border border-slate-100">
              <div class="text-brand-primary bg-emerald-100/50 p-2 rounded-lg"><i data-lucide="user-check" class="w-5 h-5"></i></div>
              <p class="text-xs text-slate-700 font-medium">Licensed pharmacist verification guarantees safety.</p>
            </div>
            <div class="flex items-center gap-3 bg-white p-3.5 rounded-xl shadow-sm border border-slate-100">
              <div class="text-brand-primary bg-emerald-100/50 p-2 rounded-lg"><i data-lucide="lock" class="w-5 h-5"></i></div>
              <p class="text-xs text-slate-700 font-medium">HIPAA compliant encrypted patient records.</p>
            </div>
          </div>
        </div>

        <!-- Dynamic Simulated Upload Form -->
        <div class="lg:col-span-7" data-aos="fade-left">
          <div class="bg-white p-6 sm:p-8 rounded-3xl shadow-xl border border-emerald-100">
            <form id="rx-form" onsubmit="handlePrescriptionSubmit(event)" class="space-y-5">
              <div class="grid sm:grid-cols-2 gap-4">
                <div class="space-y-1">
                  <label class="text-xs text-slate-500 font-semibold uppercase tracking-wider">Patient Name</label>
                  <input type="text" id="rx-name" required placeholder="Enter Patient Name" class="w-full bg-slate-50 border border-slate-200 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary rounded-xl px-4 py-3 text-sm focus:outline-none">
                </div>
                <div class="space-y-1">
                  <label class="text-xs text-slate-500 font-semibold uppercase tracking-wider">WhatsApp/Mobile No.</label>
                  <input type="tel" id="rx-mobile" required placeholder="e.g. 9888687080" class="w-full bg-slate-50 border border-slate-200 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary rounded-xl px-4 py-3 text-sm focus:outline-none">
                </div>
              </div>

              <!-- Drag & Drop Prescription Area -->
              <div class="space-y-1">
                <label class="text-xs text-slate-500 font-semibold uppercase tracking-wider">Upload Prescription Image/PDF</label>
                <div class="border-2 border-dashed border-emerald-200 bg-emerald-50/20 hover:bg-emerald-50/50 transition-colors p-6 rounded-2xl flex flex-col items-center justify-center text-center cursor-pointer relative" id="drop-zone" onclick="triggerFileSelect()">
                  <input type="file" id="rx-file" onchange="handleFileChange()" class="hidden" accept="image/*,application/pdf">
                  <div class="bg-emerald-100 text-brand-primary p-3 rounded-full mb-3">
                    <i data-lucide="image-plus" id="upload-icon" class="w-6 h-6"></i>
                  </div>
                  <p class="text-sm font-semibold text-slate-800" id="upload-status">Drag & drop photo or <span class="text-brand-primary underline">browse</span></p>
                  <p class="text-[10px] text-slate-400 mt-1">Supports PNG, JPG, JPEG, PDF up to 10MB</p>
                </div>
              </div>

              <!-- Message -->
              <div class="space-y-1">
                <label class="text-xs text-slate-500 font-semibold uppercase tracking-wider">Instructions (Optional)</label>
                <textarea id="rx-message" rows="3" placeholder="Add specific delivery instructions, generic choices, or listing of specific medicines needed." class="w-full bg-slate-50 border border-slate-200 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary rounded-xl px-4 py-3 text-sm focus:outline-none resize-none"></textarea>
              </div>

              <button type="submit" class="w-full bg-brand-primary hover:bg-brand-secondary text-white py-3.5 rounded-xl font-bold transition-all shadow-md shadow-brand-primary/20 flex items-center justify-center gap-2">
                <i data-lucide="check-circle" class="w-5 h-5"></i> Submit Prescription via WhatsApp
              </button>
            </form>

            <!-- Scanning Animation Overlay simulation -->
            <div id="scanning-indicator" class="hidden text-center py-8 space-y-4">
              <div class="relative w-16 h-16 mx-auto">
                <div class="absolute inset-0 rounded-full border-4 border-slate-100"></div>
                <div class="absolute inset-0 rounded-full border-4 border-brand-primary border-t-transparent animate-spin"></div>
                <i data-lucide="scan" class="w-6 h-6 text-brand-primary absolute inset-0 m-auto"></i>
              </div>
              <p class="font-semibold text-slate-800">Verifying Patient Details...</p>
              <p class="text-xs text-slate-400 max-w-sm mx-auto">We are reading prescription structures to verify standard therapeutic categories and secure your medicine lists.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- MEDICINE AVAILABILITY CHECK & GENERIC SUBSTITUTE EXPLORER -->
  <section class="py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid lg:grid-cols-2 gap-12 items-center">
        <!-- Map and location info -->
        <div class="space-y-6" data-aos="fade-right">
          <span class="text-brand-primary font-bold tracking-widest uppercase text-xs">Smart Search</span>
          <h2 class="font-poppins font-bold text-3xl sm:text-4xl text-slate-900 leading-tight">Instant Stock & Substitute Finder</h2>
          <p class="text-slate-600">
            Check if your prescribed medicine is available in our physical store in Machuatoli, or let our instant validator show you identical active salts from premium alternative manufacturers.
          </p>
          
          <div class="space-y-4 pt-2">
            <div class="flex gap-4">
              <div class="bg-emerald-50 text-brand-primary p-3 rounded-xl h-fit"><i data-lucide="heart-pulse" class="w-6 h-6"></i></div>
              <div>
                <h4 class="font-bold text-slate-900">Verified Equivalents</h4>
                <p class="text-slate-500 text-sm">We only show equivalents approved by WHO-GMP standards.</p>
              </div>
            </div>
            <div class="flex gap-4">
              <div class="bg-emerald-50 text-brand-primary p-3 rounded-xl h-fit"><i data-lucide="arrow-down-narrow-wide" class="w-6 h-6"></i></div>
              <div>
                <h4 class="font-bold text-slate-900">Drastic Cost Cut</h4>
                <p class="text-slate-500 text-sm">Equivalent molecules can save up to 75% on monthly health maintenance bills.</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Live interactive checker -->
        <div class="bg-brand-bg p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-lg" data-aos="fade-left">
          <h3 class="font-poppins font-bold text-xl text-slate-900 mb-6 flex items-center gap-2">
            <i data-lucide="package-search" class="text-brand-primary w-5 h-5"></i> Stock & Equivalent Finder
          </h3>
          <div class="space-y-4">
            <div>
              <label class="text-xs text-slate-400 font-bold uppercase tracking-wider block mb-2">Select or Enter Prescribed Brand</label>
              <select id="stock-checker-select" onchange="runStockAndAlternativeCheck()" class="w-full bg-white border border-slate-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:ring-1 focus:ring-brand-primary">
                <option value="">-- Choose Brand --</option>
                <option value="Calpol 650mg">Calpol 650mg</option>
                <option value="Glycomet 500mg">Glycomet 500mg</option>
                <option value="Pantocid 40mg">Pantocid 40mg</option>
                <option value="Lipvas 10mg">Lipvas 10mg</option>
                <option value="Telma 40mg">Telma 40mg</option>
              </select>
            </div>

            <!-- Checker output box -->
            <div id="checker-result-box" class="hidden bg-white p-5 rounded-2xl border border-emerald-100/65 space-y-3">
              <div class="flex justify-between items-center pb-2 border-b border-slate-100">
                <span class="text-xs text-slate-400 uppercase font-semibold">Stock Availability</span>
                <span class="text-xs bg-emerald-100 text-brand-primary px-2.5 py-1 rounded-full font-bold">IN STOCK</span>
              </div>
              <div>
                <h4 id="checked-med-name" class="font-bold text-slate-900">Glycomet 500mg</h4>
                <p id="checked-med-price" class="text-sm font-semibold text-brand-primary mt-1">MRP: ₹54</p>
              </div>
              <div class="bg-emerald-50/50 p-3 rounded-xl border border-emerald-100/50">
                <h5 class="text-xs font-bold text-emerald-900 flex items-center gap-1.5 mb-1.5">
                  <i data-lucide="sparkles" class="w-3.5 h-3.5 text-brand-primary animate-pulse"></i> Recommended Equivalents (Cheaper Active Molecules)
                </h5>
                <p id="checked-med-alternatives" class="text-xs text-slate-600 leading-relaxed">Metformin 500mg, Obimet 500mg, Met SMALL 500mg</p>
              </div>
              <div class="pt-2">
                <button onclick="addCheckedToWhatsApp()" class="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2">
                  <i data-lucide="message-square" class="w-4 h-4"></i> Order this substitute on WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ABOUT US SECTION -->
  <section id="about" class="py-20 bg-slate-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid lg:grid-cols-12 gap-12 items-center">
        <!-- About Visuals -->
        <div class="lg:col-span-5" data-aos="fade-right">
          <div class="relative">
            <div class="absolute inset-0 bg-brand-primary/10 rounded-3xl rotate-3 scale-105"></div>
            <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=600&auto=format&fit=crop" 
                 alt="Experienced Pharmacists Patna" 
                 referrerpolicy="no-referrer"
                 class="relative rounded-3xl shadow-xl w-full h-[380px] object-cover border-4 border-white">
          </div>
        </div>

        <!-- About Text -->
        <div class="lg:col-span-7 space-y-6" data-aos="fade-left">
          <span class="text-brand-primary font-bold tracking-widest uppercase text-xs">Who We Are</span>
          <h2 class="font-poppins font-bold text-3xl sm:text-4xl text-slate-900 leading-tight">Experienced Pharmacy Trusted by Hundreds of Patna Families</h2>
          <p class="text-slate-600 text-base leading-relaxed">
            PAB Remedies has been serving Machuatoli, Dujra Diara, and surrounding Patna sectors for years. We carry a stellar reputation for delivering accurate prescription listings, genuine surgical devices, and original baby healthcare goods at affordable pricing with excellent customer services.
          </p>

          <div class="grid sm:grid-cols-2 gap-4">
            <div class="p-4 bg-white rounded-xl shadow-sm border border-slate-100 flex items-start gap-3">
              <i data-lucide="thumbs-up" class="w-5 h-5 text-brand-primary shrink-0 mt-0.5"></i>
              <div>
                <h4 class="font-bold text-slate-950 text-sm">Customer First Policy</h4>
                <p class="text-xs text-slate-500">Free, professional advice from licensed pharmacists.</p>
              </div>
            </div>
            <div class="p-4 bg-white rounded-xl shadow-sm border border-slate-100 flex items-start gap-3">
              <i data-lucide="percent" class="w-5 h-5 text-brand-primary shrink-0 mt-0.5"></i>
              <div>
                <h4 class="font-bold text-slate-950 text-sm">Genuine Price Matching</h4>
                <p class="text-xs text-slate-500">Honest prices with regular customer discounts.</p>
              </div>
            </div>
            <div class="p-4 bg-white rounded-xl shadow-sm border border-slate-100 flex items-start gap-3">
              <i data-lucide="award" class="w-5 h-5 text-brand-primary shrink-0 mt-0.5"></i>
              <div>
                <h4 class="font-bold text-slate-950 text-sm">Quality Assurance</h4>
                <p class="text-xs text-slate-500">100% strict verification of expiry batch listings.</p>
              </div>
            </div>
            <div class="p-4 bg-white rounded-xl shadow-sm border border-slate-100 flex items-start gap-3">
              <i data-lucide="sparkle" class="w-5 h-5 text-brand-primary shrink-0 mt-0.5"></i>
              <div>
                <h4 class="font-bold text-slate-950 text-sm">Vast Inventory</h4>
                <p class="text-xs text-slate-500">Instant stocks for diabetes and cardiac patients.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CUSTOMER REVIEWS SLIDER -->
  <section class="py-20 bg-white overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center max-w-3xl mx-auto mb-16">
        <span class="text-brand-primary font-bold tracking-widest uppercase text-xs">Testimonials</span>
        <h2 class="font-poppins font-bold text-3xl sm:text-4xl text-slate-900 mt-2">What Our Customers Say</h2>
        <div class="flex items-center justify-center gap-1 mt-3">
          <i data-lucide="star" class="w-5 h-5 fill-amber-400 text-amber-400"></i>
          <span class="font-bold text-slate-900 text-lg">4.9/5</span>
          <span class="text-slate-400 text-sm ml-1">(Based on 300+ Patna verified buyers)</span>
        </div>
      </div>

      <!-- Testimonial Grid -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <!-- Review 1 -->
        <div class="bg-brand-bg p-6 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow flex flex-col justify-between" data-aos="fade-up" data-aos-delay="100">
          <div>
            <div class="flex gap-1 text-amber-400 mb-4">
              <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
              <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
              <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
              <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
              <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
            </div>
            <p class="text-slate-600 text-sm leading-relaxed italic">"I've been ordering all emergency medicines for my grandmother from PAB Remedies. Their 45-minute delivery in Patna is unmatched! Very helpful staff who even suggest affordable generic substitutions."</p>
          </div>
          <div class="flex items-center gap-3 mt-6 pt-4 border-t border-slate-200/50">
            <div class="bg-brand-primary/10 text-brand-primary w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm">S</div>
            <div>
              <h4 class="font-bold text-slate-950 text-sm">Saurabh Kumar Singh</h4>
              <p class="text-[10px] text-slate-400">Kankarbagh, Patna</p>
            </div>
          </div>
        </div>

        <!-- Review 2 -->
        <div class="bg-brand-bg p-6 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow flex flex-col justify-between" data-aos="fade-up" data-aos-delay="200">
          <div>
            <div class="flex gap-1 text-amber-400 mb-4">
              <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
              <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
              <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
              <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
              <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
            </div>
            <p class="text-slate-600 text-sm leading-relaxed italic">"Located right opposite Parwati Mandir, they are my go-to medical store. Extremely genuine medicines, and they gave me a neat discount on my monthly diabetes prescription. Highly recommended!"</p>
          </div>
          <div class="flex items-center gap-3 mt-6 pt-4 border-t border-slate-200/50">
            <div class="bg-brand-primary/10 text-brand-primary w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm">P</div>
            <div>
              <h4 class="font-bold text-slate-950 text-sm">Priyanka Roy</h4>
              <p class="text-[10px] text-slate-400">Machuatoli, Patna</p>
            </div>
          </div>
        </div>

        <!-- Review 3 -->
        <div class="bg-brand-bg p-6 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow flex flex-col justify-between" data-aos="fade-up" data-aos-delay="300">
          <div>
            <div class="flex gap-1 text-amber-400 mb-4">
              <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
              <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
              <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
              <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
              <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
            </div>
            <p class="text-slate-600 text-sm leading-relaxed italic">"As a practicing physician, I always recommend PAB Remedies to my patients for authentic surgical products and prescription medicines. Their stock level is exceptional—rare medicines are easily available."</p>
          </div>
          <div class="flex items-center gap-3 mt-6 pt-4 border-t border-slate-200/50">
            <div class="bg-brand-primary/10 text-brand-primary w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm">D</div>
            <div>
              <h4 class="font-bold text-slate-950 text-sm">Dr. Alok Vardhan</h4>
              <p class="text-[10px] text-slate-400">Rajendra Nagar, Patna</p>
            </div>
          </div>
        </div>

        <!-- Review 4 -->
        <div class="bg-brand-bg p-6 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow flex flex-col justify-between" data-aos="fade-up" data-aos-delay="100">
          <div>
            <div class="flex gap-1 text-amber-400 mb-4">
              <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
              <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
              <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
              <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
              <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
            </div>
            <p class="text-slate-600 text-sm leading-relaxed italic">"Excellent doorstep delivery! I uploaded my prescription via their WhatsApp, and they delivered the baby food and cardiac medicines within 30 minutes. The pharmacist was very courteous."</p>
          </div>
          <div class="flex items-center gap-3 mt-6 pt-4 border-t border-slate-200/50">
            <div class="bg-brand-primary/10 text-brand-primary w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm">R</div>
            <div>
              <h4 class="font-bold text-slate-950 text-sm">Ramesh Pathak</h4>
              <p class="text-[10px] text-slate-400">Dujra, Patna</p>
            </div>
          </div>
        </div>

        <!-- Review 5 -->
        <div class="bg-brand-bg p-6 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow flex flex-col justify-between" data-aos="fade-up" data-aos-delay="200">
          <div>
            <div class="flex gap-1 text-amber-400 mb-4">
              <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
              <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
              <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
              <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
              <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
            </div>
            <p class="text-slate-600 text-sm leading-relaxed italic">"Great customer service! I tried several pharmacies for an imported skin lotion, but only PAB Remedies had it in stock. Their prices are very reasonable and they maintain 100% original stock."</p>
          </div>
          <div class="flex items-center gap-3 mt-6 pt-4 border-t border-slate-200/50">
            <div class="bg-brand-primary/10 text-brand-primary w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm">A</div>
            <div>
              <h4 class="font-bold text-slate-950 text-sm">Anjali Sinha</h4>
              <p class="text-[10px] text-slate-400">Boring Road, Patna</p>
            </div>
          </div>
        </div>

        <!-- Review 6 -->
        <div class="bg-brand-bg p-6 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow flex flex-col justify-between" data-aos="fade-up" data-aos-delay="300">
          <div>
            <div class="flex gap-1 text-amber-400 mb-4">
              <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
              <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
              <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
              <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
              <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
            </div>
            <p class="text-slate-600 text-sm leading-relaxed italic">"Convenient availability and quick response over WhatsApp. PAB Remedies makes uploading prescriptions and getting deliveries smooth. Their physical shop is also very spacious and clean."</p>
          </div>
          <div class="flex items-center gap-3 mt-6 pt-4 border-t border-slate-200/50">
            <div class="bg-brand-primary/10 text-brand-primary w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm">A</div>
            <div>
              <h4 class="font-bold text-slate-950 text-sm">Amitesh Pandey</h4>
              <p class="text-[10px] text-slate-400">Mahendru, Patna</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- FAQ SECTION (10 ACCORDIONS) -->
  <section class="py-20 bg-slate-50">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16" data-aos="fade-up">
        <span class="text-brand-primary font-bold tracking-widest uppercase text-xs">Got Questions?</span>
        <h2 class="font-poppins font-bold text-3xl sm:text-4xl text-slate-900 mt-2">Frequently Asked Questions</h2>
        <p class="text-slate-500 mt-4">Read clear, helpful answers to common inquiries from our Patna patient community.</p>
      </div>

      <div class="space-y-4" id="faq-container">
        <!-- FAQ 1 -->
        <div class="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden" data-aos="fade-up">
          <button onclick="toggleFAQ(0)" class="w-full flex justify-between items-center p-6 text-left font-semibold text-slate-900 focus:outline-none hover:bg-slate-50/50">
            <span>How can I order medicines online from PAB Remedies?</span>
            <i data-lucide="chevron-down" class="w-5 h-5 text-brand-primary transition-transform" id="faq-chevron-0"></i>
          </button>
          <div id="faq-ans-0" class="hidden px-6 pb-6 text-sm text-slate-500 leading-relaxed">
            You can easily order by searching for medicines in our catalog and adding them to your cart, or by uploading your prescription through our 'Upload Prescription' form. Once submitted, our team will instantly verify it and contact you via phone or WhatsApp to confirm your delivery.
          </div>
        </div>

        <!-- FAQ 2 -->
        <div class="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden" data-aos="fade-up">
          <button onclick="toggleFAQ(1)" class="w-full flex justify-between items-center p-6 text-left font-semibold text-slate-900 focus:outline-none hover:bg-slate-50/50">
            <span>Do you deliver all over Patna? What are the charges?</span>
            <i data-lucide="chevron-down" class="w-5 h-5 text-brand-primary transition-transform" id="faq-chevron-1"></i>
          </button>
          <div id="faq-ans-1" class="hidden px-6 pb-6 text-sm text-slate-500 leading-relaxed">
            Yes, we offer fast home delivery across all major locations in Patna, including Machuatoli, Kankarbagh, Boring Road, Rajendra Nagar, Mahendru, and more. Delivery is FREE for orders above ₹500. For orders below ₹500, a nominal charge of ₹30 is applicable.
          </div>
        </div>

        <!-- FAQ 3 -->
        <div class="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden" data-aos="fade-up">
          <button onclick="toggleFAQ(2)" class="w-full flex justify-between items-center p-6 text-left font-semibold text-slate-900 focus:outline-none hover:bg-slate-50/50">
            <span>How fast will my medicines be delivered?</span>
            <i data-lucide="chevron-down" class="w-5 h-5 text-brand-primary transition-transform" id="faq-chevron-2"></i>
          </button>
          <div id="faq-ans-2" class="hidden px-6 pb-6 text-sm text-slate-500 leading-relaxed">
            Local deliveries within Machuatoli, Dujra, and surrounding areas are completed within 30-45 minutes. For other areas in Patna, we deliver on the same day, typically within 1 to 2 hours of order confirmation.
          </div>
        </div>

        <!-- FAQ 4 -->
        <div class="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden" data-aos="fade-up">
          <button onclick="toggleFAQ(3)" class="w-full flex justify-between items-center p-6 text-left font-semibold text-slate-900 focus:outline-none hover:bg-slate-50/50">
            <span>Is PAB Remedies open 24x7 for emergencies?</span>
            <i data-lucide="chevron-down" class="w-5 h-5 text-brand-primary transition-transform" id="faq-chevron-3"></i>
          </button>
          <div id="faq-ans-3" class="hidden px-6 pb-6 text-sm text-slate-500 leading-relaxed">
            Yes, our medical shop opposite Parwati Mandir is open 24x7 for all medical requirements and emergencies. You can also call our emergency hotline at 09888687080 or message us on WhatsApp anytime.
          </div>
        </div>

        <!-- FAQ 5 -->
        <div class="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden" data-aos="fade-up">
          <button onclick="toggleFAQ(4)" class="w-full flex justify-between items-center p-6 text-left font-semibold text-slate-900 focus:outline-none hover:bg-slate-50/50">
            <span>Can I buy prescription-only medicines without a prescription?</span>
            <i data-lucide="chevron-down" class="w-5 h-5 text-brand-primary transition-transform" id="faq-chevron-4"></i>
          </button>
          <div id="faq-ans-4" class="hidden px-6 pb-6 text-sm text-slate-500 leading-relaxed">
            No, Schedule H and other prescription-only medicines strictly require a valid doctor's prescription. You can upload your prescription on our website or show it to our delivery partner at the time of delivery.
          </div>
        </div>

        <!-- FAQ 6 -->
        <div class="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden" data-aos="fade-up">
          <button onclick="toggleFAQ(5)" class="w-full flex justify-between items-center p-6 text-left font-semibold text-slate-900 focus:outline-none hover:bg-slate-50/50">
            <span>Are the medicines sold by PAB Remedies 100% genuine?</span>
            <i data-lucide="chevron-down" class="w-5 h-5 text-brand-primary transition-transform" id="faq-chevron-5"></i>
          </button>
          <div id="faq-ans-5" class="hidden px-6 pb-6 text-sm text-slate-500 leading-relaxed">
            Absolutely. We procure all our medicines directly from authorized company distributors and reputable pharmaceutical manufacturers. We adhere to rigid cold-chain maintenance standards and verify batch details thoroughly.
          </div>
        </div>

        <!-- FAQ 7 -->
        <div class="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden" data-aos="fade-up">
          <button onclick="toggleFAQ(6)" class="w-full flex justify-between items-center p-6 text-left font-semibold text-slate-900 focus:outline-none hover:bg-slate-50/50">
            <span>Do you offer generic substitutes for branded medicines?</span>
            <i data-lucide="chevron-down" class="w-5 h-5 text-brand-primary transition-transform" id="faq-chevron-6"></i>
          </button>
          <div id="faq-ans-6" class="hidden px-6 pb-6 text-sm text-slate-500 leading-relaxed">
            Yes, we promote affordable healthcare. If requested, our licensed and experienced pharmacists can suggest high-quality, WHO-GMP certified generic substitutes that have the exact same active ingredients, saving you up to 50-70% on your medical bills.
          </div>
        </div>

        <!-- FAQ 8 -->
        <div class="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden" data-aos="fade-up">
          <button onclick="toggleFAQ(7)" class="w-full flex justify-between items-center p-6 text-left font-semibold text-slate-900 focus:outline-none hover:bg-slate-50/50">
            <span>What categories of products are available at your Patna store?</span>
            <i data-lucide="chevron-down" class="w-5 h-5 text-brand-primary transition-transform" id="faq-chevron-7"></i>
          </button>
          <div id="faq-ans-7" class="hidden px-6 pb-6 text-sm text-slate-500 leading-relaxed">
            We are a full-service medical store stocking Prescription Drugs, OTC medicines, Diabetes care, Cardiac medicines, Baby care, Women's care, Personal hygiene, Skin & Hair care, Ayurvedic/Herbal supplements, Surgical items, and Medical devices like BP/sugar monitors.
          </div>
        </div>

        <!-- FAQ 9 -->
        <div class="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden" data-aos="fade-up">
          <button onclick="toggleFAQ(8)" class="w-full flex justify-between items-center p-6 text-left font-semibold text-slate-900 focus:outline-none hover:bg-slate-50/50">
            <span>What payment methods do you accept for home delivery?</span>
            <i data-lucide="chevron-down" class="w-5 h-5 text-brand-primary transition-transform" id="faq-chevron-8"></i>
          </button>
          <div id="faq-ans-8" class="hidden px-6 pb-6 text-sm text-slate-500 leading-relaxed">
            We offer maximum flexibility. You can pay via UPI (PhonePe, GPay, Paytm), Credit/Debit cards, Net Banking, or cash on delivery (COD) once your parcel arrives securely at your doorstep.
          </div>
        </div>

        <!-- FAQ 10 -->
        <div class="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden" data-aos="fade-up">
          <button onclick="toggleFAQ(9)" class="w-full flex justify-between items-center p-6 text-left font-semibold text-slate-900 focus:outline-none hover:bg-slate-50/50">
            <span>How do I check the availability of a specific medicine?</span>
            <i data-lucide="chevron-down" class="w-5 h-5 text-brand-primary transition-transform" id="faq-chevron-9"></i>
          </button>
          <div id="faq-ans-9" class="hidden px-6 pb-6 text-sm text-slate-500 leading-relaxed">
            You can search for the medicine using our 'Medicine Search' bar above, use our 'Medicine Availability Check' form on this page, or simply send a photo of your medicine strip/box to our WhatsApp at +91 9888687080 for instant verification.
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CONTACT & ADDRESS MAP SECTION -->
  <section id="contact" class="py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid lg:grid-cols-12 gap-12">
        <!-- Contact Details -->
        <div class="lg:col-span-5 space-y-8" data-aos="fade-right">
          <div>
            <span class="text-brand-primary font-bold tracking-widest uppercase text-xs">Locate Us</span>
            <h2 class="font-poppins font-bold text-3xl text-slate-900 mt-2">Get in Touch or Visit Store</h2>
            <p class="text-slate-500 mt-4 text-sm leading-relaxed">We are located centrally in Patna, opposite Parwati Mandir in Machuatoli. Visit us directly or order from home.</p>
          </div>

          <div class="space-y-4">
            <div class="flex items-start gap-4">
              <div class="bg-emerald-50 text-brand-primary p-3 rounded-xl shrink-0"><i data-lucide="map-pin" class="w-5 h-5"></i></div>
              <div>
                <h4 class="font-bold text-slate-950 text-sm">Our Location</h4>
                <p class="text-xs text-slate-600 mt-1 leading-relaxed">
                  Shop No.1, Arya Kumar Road, Opposite Parwati Mandir, Machuatoli, Dujra Diara, Patna, Bihar 800004
                </p>
              </div>
            </div>

            <div class="flex items-start gap-4">
              <div class="bg-emerald-50 text-brand-primary p-3 rounded-xl shrink-0"><i data-lucide="phone-call" class="w-5 h-5"></i></div>
              <div>
                <h4 class="font-bold text-slate-950 text-sm">Emergency Hotlines</h4>
                <p class="text-xs text-slate-600 mt-1">Primary: <a href="tel:09888687080" class="hover:underline font-bold text-slate-900">09888687080</a></p>
                <p class="text-xs text-slate-600">WhatsApp: <a href="https://wa.me/919888687080" class="hover:underline font-bold text-slate-900">+91 9888687080</a></p>
              </div>
            </div>

            <div class="flex items-start gap-4">
              <div class="bg-emerald-50 text-brand-primary p-3 rounded-xl shrink-0"><i data-lucide="calendar-clock" class="w-5 h-5"></i></div>
              <div>
                <h4 class="font-bold text-slate-950 text-sm">Working Hours</h4>
                <p class="text-xs text-slate-600 mt-1 font-semibold">Open 24 Hours • Monday to Sunday</p>
                <p class="text-[10px] text-brand-primary font-medium uppercase tracking-wider">Store never closes, including public holidays</p>
              </div>
            </div>
          </div>

          <!-- CTAs -->
          <div class="flex flex-wrap gap-3">
            <a href="tel:09888687080" class="flex items-center gap-2 bg-slate-950 text-white px-6 py-3.5 rounded-xl font-bold text-sm hover:bg-slate-800 transition-colors shadow-lg">
              <i data-lucide="phone" class="w-4 h-4"></i> Call Now
            </a>
            <a href="https://wa.me/919888687080" target="_blank" class="flex items-center gap-2 bg-emerald-600 text-white px-6 py-3.5 rounded-xl font-bold text-sm hover:bg-emerald-700 transition-colors shadow-lg">
              <i data-lucide="message-square" class="w-4 h-4"></i> Order on WhatsApp
            </a>
          </div>
        </div>

        <!-- Simulated Map View -->
        <div class="lg:col-span-7" data-aos="fade-left">
          <div class="bg-slate-50 border border-slate-200/60 p-3 rounded-3xl h-[380px] sm:h-[450px] relative overflow-hidden shadow-md flex items-center justify-center">
            <!-- Leaflet/Google Embed Map placeholder styled premium -->
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3597.8037139151247!2d85.14856011142279!3d25.611451114002766!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f29df5ec6a2569%3A0xe2be822dc4d909fa!2sArya%20Kumar%20Rd%2C%20Machhua%20Toli%2C%20Patna%2C%20Bihar%20800004!5e0!3m2!1sen!2sin!4v1719582103444!5m2!1sen!2sin" 
              class="w-full h-full rounded-2xl border-0 shadow-inner" 
              allowfullscreen="" 
              loading="lazy" 
              referrerpolicy="no-referrer-when-downgrade">
            </iframe>
            
            <!-- Map Card indicator -->
            <div class="absolute bottom-6 left-6 bg-slate-950/90 text-white p-4 rounded-xl backdrop-blur-md max-w-xs border border-white/10 hidden sm:block shadow-lg">
              <h5 class="font-bold text-xs uppercase text-brand-accent tracking-widest mb-1">PHYSICAL STORE</h5>
              <p class="text-[11px] text-slate-300 leading-relaxed font-medium">Shop No.1, Arya Kumar Rd, Machuatoli, Opp Parwati Mandir, Patna</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- PROFESSIONAL FOOTER -->
  <footer class="bg-slate-950 text-slate-300 pt-16 pb-8 relative border-t border-slate-900">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 border-b border-slate-800/80 pb-12">
        <!-- Col 1 Logo & Intro -->
        <div class="lg:col-span-4 space-y-5">
          <div class="flex items-center gap-3">
            <div class="bg-brand-primary text-white p-2 rounded-lg">
              <i data-lucide="cross" class="w-5 h-5"></i>
            </div>
            <div>
              <span class="font-poppins font-bold text-lg text-white tracking-tight">PAB REMEDIES</span>
              <p class="text-[9px] tracking-widest text-brand-primary uppercase font-bold">Patna Chemists & Druggists</p>
            </div>
          </div>
          <p class="text-xs text-slate-400 leading-relaxed">
            Your trusted 24x7 local chemists shop in Patna. Offering verified genuine medicines, reliable temperature-controlled home packaging, and fast prescription fulfilment opposite Parwati Mandir.
          </p>
          <div class="flex gap-3 pt-2">
            <a href="#" class="bg-slate-900 hover:bg-brand-primary hover:text-white text-slate-400 p-2 rounded-lg transition-colors"><i data-lucide="facebook" class="w-4 h-4"></i></a>
            <a href="#" class="bg-slate-900 hover:bg-brand-primary hover:text-white text-slate-400 p-2 rounded-lg transition-colors"><i data-lucide="twitter" class="w-4 h-4"></i></a>
            <a href="#" class="bg-slate-900 hover:bg-brand-primary hover:text-white text-slate-400 p-2 rounded-lg transition-colors"><i data-lucide="instagram" class="w-4 h-4"></i></a>
          </div>
        </div>

        <!-- Col 2 Services links -->
        <div class="lg:col-span-2.5 space-y-4">
          <h4 class="font-poppins font-semibold text-xs text-white uppercase tracking-wider">Our Services</h4>
          <ul class="space-y-2 text-xs text-slate-400">
            <li><a href="#upload" class="hover:text-brand-accent transition-colors">Prescription Upload</a></li>
            <li><a href="#categories" class="hover:text-brand-accent transition-colors">Medicine Search</a></li>
            <li><a href="#services" class="hover:text-brand-accent transition-colors">Doorstep Delivery</a></li>
            <li><a href="#about" class="hover:text-brand-accent transition-colors">Generic Alternates</a></li>
            <li><a href="#contact" class="hover:text-brand-accent transition-colors">24/7 Critical Care Support</a></li>
          </ul>
        </div>

        <!-- Col 3 Medicine Categories links -->
        <div class="lg:col-span-2.5 space-y-4">
          <h4 class="font-poppins font-semibold text-xs text-white uppercase tracking-wider">Categories</h4>
          <ul class="space-y-2 text-xs text-slate-400">
            <li><a href="#categories" class="hover:text-brand-accent transition-colors">Prescription Meds</a></li>
            <li><a href="#categories" class="hover:text-brand-accent transition-colors">OTC Medicines</a></li>
            <li><a href="#categories" class="hover:text-brand-accent transition-colors">Diabetes Care</a></li>
            <li><a href="#categories" class="hover:text-brand-accent transition-colors">Heart Health</a></li>
            <li><a href="#categories" class="hover:text-brand-accent transition-colors">Vitamins & Supplements</a></li>
          </ul>
        </div>

        <!-- Col 4 Contact block -->
        <div class="lg:col-span-3 space-y-4">
          <h4 class="font-poppins font-semibold text-xs text-white uppercase tracking-wider">Contact Store</h4>
          <p class="text-xs text-slate-400 leading-relaxed">
            Shop No.1, Arya Kumar Road, Opposite Parwati Mandir, Machuatoli, Patna 800004
          </p>
          <div class="space-y-1.5 text-xs">
            <p class="flex items-center gap-2 text-slate-400"><i data-lucide="phone" class="w-3.5 h-3.5 text-brand-primary"></i> 09888687080</p>
            <p class="flex items-center gap-2 text-slate-400"><i data-lucide="message-square" class="w-3.5 h-3.5 text-brand-primary"></i> +91 9888687080</p>
            <p class="flex items-center gap-2 text-slate-400"><i data-lucide="clock" class="w-3.5 h-3.5 text-brand-primary"></i> Open 24 Hours / 7 Days</p>
          </div>
        </div>
      </div>

      <!-- Footer Bottom -->
      <div class="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
        <p>&copy; 2026 PAB Remedies Chemists Shop and Medical Store. All rights reserved.</p>
        <div class="flex items-center gap-4 text-[10px] tracking-wide uppercase font-bold text-slate-400">
          <span>Patna, Bihar 800004</span>
          <span>•</span>
          <span>Reg. No. 800004/PH</span>
        </div>
      </div>
    </div>
  </footer>

  <!-- FLOATING CONFLICTS: WHATSAPP, PHONE AND BACK TO TOP -->
  <div class="fixed bottom-6 right-6 flex flex-col gap-3.5 z-50">
    <!-- Back to top -->
    <button id="back-to-top" onclick="scrollToTop()" class="bg-slate-900 text-white p-3 rounded-full shadow-lg hover:bg-brand-primary hover:scale-105 transition-all opacity-0 pointer-events-none">
      <i data-lucide="arrow-up" class="w-5 h-5"></i>
    </button>
    
    <!-- Phone Call -->
    <a href="tel:09888687080" class="bg-brand-primary text-white p-4 rounded-full shadow-2xl pulse-ring flex items-center justify-center hover:scale-105 transition-transform">
      <i data-lucide="phone" class="w-6 h-6"></i>
    </a>
    
    <!-- WhatsApp Chat -->
    <a href="https://wa.me/919888687080" target="_blank" class="bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center hover:scale-105 transition-transform">
      <i data-lucide="message-square" class="w-6 h-6"></i>
    </a>
  </div>

  <!-- AOS Script -->
  <script src="https://unpkg.com/aos@next/dist/aos.js"></script>
  
  <!-- INTERACTIVE BUSINESS JAVASCRIPT -->
  <script>
    // Global catalog and cart array
    const MEDICINE_CATALOG = [
      { id: "med-1", name: "Calpol 650mg", category: "OTC Medicines", price: 32, mrp: 35, packSize: "15 Tablets", inStock: true, requiresPrescription: false, manufacturer: "GSK Pharmaceuticals" },
      { id: "med-2", name: "Glycomet 500mg", category: "Diabetes", price: 54, mrp: 60, packSize: "10 Tablets", inStock: true, requiresPrescription: true, manufacturer: "USV Private Ltd" },
      { id: "med-3", name: "Pantocid 40mg", category: "Prescription Medicines", price: 135, mrp: 152, packSize: "15 Tablets", inStock: true, requiresPrescription: true, manufacturer: "Sun Pharma" },
      { id: "med-4", name: "Lipvas 10mg", category: "Heart Care", price: 110, mrp: 125, packSize: "15 Tablets", inStock: true, requiresPrescription: true, manufacturer: "Cipla Ltd" },
      { id: "med-5", name: "Shelcal 500mg", category: "Nutrition", price: 120, mrp: 132, packSize: "15 Tablets", inStock: true, requiresPrescription: false, manufacturer: "Torrent Pharma" },
      { id: "med-6", name: "Himalaya Liv.52 DS", category: "Ayurvedic", price: 170, mrp: 180, packSize: "60 Tablets", inStock: true, requiresPrescription: false, manufacturer: "Himalaya Drugs" },
      { id: "med-7", name: "Becosules Capsules", category: "Nutrition", price: 45, mrp: 50, packSize: "20 Capsules", inStock: true, requiresPrescription: false, manufacturer: "Pfizer Ltd" },
      { id: "med-8", name: "Telma 40mg", category: "Heart Care", price: 215, mrp: 235, packSize: "30 Tablets", inStock: true, requiresPrescription: true, manufacturer: "Glenmark" },
      { id: "med-9", name: "Volini Pain Spray", category: "Personal Care", price: 145, mrp: 160, packSize: "55g Spray", inStock: true, requiresPrescription: false, manufacturer: "Sun Pharma" },
      { id: "med-10", name: "Baby Dove Soap", category: "Baby Care", price: 82, mrp: 90, packSize: "75g Soap Bar", inStock: true, requiresPrescription: false, manufacturer: "Unilever" },
      { id: "med-11", name: "Cetcip 10mg", category: "OTC Medicines", price: 18, mrp: 20, packSize: "10 Tablets", inStock: true, requiresPrescription: false, manufacturer: "Cipla Ltd" },
      { id: "med-12", name: "Accu-Chek Test Strips", category: "Medical Devices", price: 975, mrp: 1045, packSize: "50 Strips", inStock: true, requiresPrescription: false, manufacturer: "Roche Diagnostics" }
    ];

    let cart = [];
    let activeCategory = "All";

    // Initialize Page
    document.addEventListener("DOMContentLoaded", () => {
      // Initialize Lucide icons
      lucide.createIcons();
      
      // Initialize Animations
      AOS.init({
        duration: 800,
        once: true,
        easing: 'ease-out-quad',
      });
      
      // Load Catalog cards
      renderCatalogCards();

      // Scroll event for Header & Back-To-Top button
      window.addEventListener("scroll", () => {
        const header = document.querySelector("header");
        const bttBtn = document.getElementById("back-to-top");
        if (window.scrollY > 150) {
          header.classList.add("shadow-lg", "py-2.5");
          header.classList.remove("py-4");
          bttBtn.classList.add("opacity-100", "pointer-events-auto");
          bttBtn.classList.remove("opacity-0", "pointer-events-none");
        } else {
          header.classList.remove("shadow-lg", "py-2.5");
          header.classList.add("py-4");
          bttBtn.classList.remove("opacity-100", "pointer-events-auto");
          bttBtn.classList.add("opacity-0", "pointer-events-none");
        }
      });
    });

    // Toggle Mobile Drawer Menu
    function toggleMobileMenu() {
      const menu = document.getElementById("mobile-menu");
      const icon = document.getElementById("menu-icon");
      if (menu.classList.contains("hidden")) {
        menu.classList.remove("hidden");
        icon.setAttribute("data-lucide", "x");
      } else {
        menu.classList.add("hidden");
        icon.setAttribute("data-lucide", "menu");
      }
      lucide.createIcons();
    }

    // Smooth Scroll back to top
    function scrollToTop() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Toggle FAQs Accordion
    function toggleFAQ(index) {
      const text = document.getElementById(\`faq-ans-\${index}\`);
      const chev = document.getElementById(\`faq-chevron-\${index}\`);
      if (text.classList.contains("hidden")) {
        text.classList.remove("hidden");
        chev.classList.add("rotate-180");
      } else {
        text.classList.add("hidden");
        chev.classList.remove("rotate-180");
      }
    }

    // Render medicine items in HTML catalog grid
    function renderCatalogCards(filteredItems = MEDICINE_CATALOG) {
      const grid = document.getElementById("catalog-grid");
      grid.innerHTML = "";

      if (filteredItems.length === 0) {
        grid.innerHTML = \`<div class="col-span-full py-12 text-center text-slate-400 font-medium">No matching medicines found in our store inventory. Please call 09888687080 to check special procurement.</div>\`;
        return;
      }

      filteredItems.forEach(med => {
        const card = document.createElement("div");
        card.className = "bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all flex flex-col justify-between";
        
        card.innerHTML = \`
          <div>
            <div class="flex justify-between items-center mb-3">
              <span class="text-[10px] bg-slate-100 text-slate-500 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">\${med.category}</span>
              \${med.requiresPrescription ? \`<span class="text-[9px] bg-red-50 text-red-600 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1"><i data-lucide="file-text" class="w-2.5 h-2.5"></i> Rx Required</span>\` : ''}
            </div>
            <h4 class="font-poppins font-bold text-slate-950 text-base">\${med.name}</h4>
            <p class="text-xs text-slate-400 font-medium mb-4">\${med.packSize} • \${med.manufacturer}</p>
          </div>
          <div class="flex items-center justify-between mt-4 pt-3 border-t border-slate-50">
            <div>
              <span class="text-xs text-slate-400 line-through">MRP: ₹\${med.mrp}</span>
              <p class="text-base font-bold text-brand-primary">₹\${med.price}</p>
            </div>
            <button onclick="addToCart('\${med.id}')" class="bg-brand-primary hover:bg-brand-secondary text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 shadow-sm">
              <i data-lucide="plus" class="w-3.5 h-3.5"></i> Add to Order
            </button>
          </div>
        \`;
        grid.appendChild(card);
      });
      lucide.createIcons();
    }

    // Filter by Category tabs
    function filterCategory(category) {
      activeCategory = category;
      
      // Update Active Styling on tabs
      const buttons = document.querySelectorAll(".cat-tab-btn");
      buttons.forEach(btn => {
        if (btn.innerText.toLowerCase().includes(category.substring(0, 5).toLowerCase()) || (category === "All" && btn.innerText.includes("All"))) {
          btn.className = "cat-tab-btn active bg-brand-primary text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full shadow-sm transition-all border border-brand-primary/10";
        } else {
          btn.className = "cat-tab-btn bg-white hover:bg-emerald-50 text-slate-700 text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full transition-all border border-slate-200";
        }
      });

      // Filter catalog
      const items = category === "All" ? MEDICINE_CATALOG : MEDICINE_CATALOG.filter(m => m.category === category);
      renderCatalogCards(items);
    }

    // Filter using search text
    function filterCatalog() {
      const query = document.getElementById("catalog-search").value.toLowerCase();
      const currentFiltered = activeCategory === "All" ? MEDICINE_CATALOG : MEDICINE_CATALOG.filter(m => m.category === activeCategory);
      
      const searchFiltered = currentFiltered.filter(m => m.name.toLowerCase().includes(query) || m.manufacturer.toLowerCase().includes(query));
      renderCatalogCards(searchFiltered);
    }

    // Cart Handlers
    function addToCart(medId) {
      const med = MEDICINE_CATALOG.find(m => m.id === medId);
      if (!med) return;

      const existing = cart.find(item => item.medicine.id === medId);
      if (existing) {
        existing.quantity += 1;
      } else {
        cart.push({ medicine: med, quantity: 1 });
      }

      updateCartUI();
    }

    function changeQuantity(medId, amt) {
      const existing = cart.find(item => item.medicine.id === medId);
      if (!existing) return;
      
      existing.quantity += amt;
      if (existing.quantity <= 0) {
        cart = cart.filter(item => item.medicine.id !== medId);
      }
      
      updateCartUI();
    }

    function updateCartUI() {
      const drawer = document.getElementById("cart-drawer");
      const list = document.getElementById("cart-items");
      const totalSpan = document.getElementById("cart-total");

      if (cart.length === 0) {
        drawer.classList.add("translate-y-28", "opacity-0", "pointer-events-none");
        return;
      }

      // Show drawer
      drawer.classList.remove("translate-y-28", "opacity-0", "pointer-events-none");
      
      list.innerHTML = "";
      let total = 0;
      
      cart.forEach(item => {
        const cost = item.medicine.price * item.quantity;
        total += cost;
        
        const row = document.createElement("div");
        row.className = "flex justify-between items-center py-1.5 border-b border-slate-900/40";
        row.innerHTML = \`
          <div>
            <p class="font-semibold text-white">\${item.medicine.name}</p>
            <p class="text-[9px] text-slate-400">₹\${item.medicine.price} x \${item.quantity}</p>
          </div>
          <div class="flex items-center gap-2">
            <button onclick="changeQuantity('\${item.medicine.id}', -1)" class="bg-slate-800 text-white rounded w-5 h-5 flex items-center justify-center font-bold hover:bg-slate-700">-</button>
            <span class="font-bold">\${item.quantity}</span>
            <button onclick="changeQuantity('\${item.medicine.id}', 1)" class="bg-slate-800 text-white rounded w-5 h-5 flex items-center justify-center font-bold hover:bg-slate-700">+</button>
          </div>
        \`;
        list.appendChild(row);
      });

      totalSpan.innerText = "₹" + total;
      lucide.createIcons();
    }

    function closeCart() {
      cart = [];
      updateCartUI();
    }

    // Format order text and redirect to Whatsapp
    function sendCartToWhatsApp() {
      if (cart.length === 0) return;
      
      let msg = "*NEW MEDICINE ORDER - PAB REMEDIES*\\n\\n";
      let total = 0;
      cart.forEach((item, idx) => {
        const itemCost = item.medicine.price * item.quantity;
        total += itemCost;
        msg += \`\${idx + 1}. \${item.medicine.name} (Qty: \${item.quantity}) - ₹\${itemCost}\\n\`;
      });
      msg += \`\\n*Total Est Price:* ₹\${total}\\n\\nPlease verify stock and confirm delivery.\`;
      
      const encoded = encodeURIComponent(msg);
      window.open(\`https://wa.me/919888687080?text=\${encoded}\`, "_blank");
      closeCart();
    }

    // Drag-And-Drop Simulated Rx Upload Form
    function triggerFileSelect() {
      document.getElementById("rx-file").click();
    }

    function handleFileChange() {
      const fileInput = document.getElementById("rx-file");
      const statusText = document.getElementById("upload-status");
      const icon = document.getElementById("upload-icon");
      
      if (fileInput.files.length > 0) {
        const file = fileInput.files[0];
        statusText.innerHTML = \`<span class="text-brand-primary font-semibold">\${file.name}</span> selected\`;
        icon.setAttribute("data-lucide", "check-check");
        icon.className = "w-6 h-6 text-brand-accent";
        lucide.createIcons();
      }
    }

    function handlePrescriptionSubmit(event) {
      event.preventDefault();
      
      const form = document.getElementById("rx-form");
      const scanner = document.getElementById("scanning-indicator");
      
      const name = document.getElementById("rx-name").value;
      const mobile = document.getElementById("rx-mobile").value;
      const desc = document.getElementById("rx-message").value;
      
      // Show scanning transition animation
      form.classList.add("hidden");
      scanner.classList.remove("hidden");
      
      setTimeout(() => {
        // Prepare WhatsApp link
        let text = \`*PRESCRIPTION UPLOAD REQUEST - PAB REMEDIES*\\n\\n*Patient Name:* \${name}\\n*WhatsApp No:* \${mobile}\\n*Notes:* \${desc || "None"}\\n\\nPrescription attached! (Please verify prescription photo in chat)\`;
        const encoded = encodeURIComponent(text);
        
        // Open WhatsApp
        window.open(\`https://wa.me/919888687080?text=\${encoded}\`, "_blank");
        
        // Reset Form
        form.reset();
        document.getElementById("upload-status").innerHTML = 'Drag & drop photo or <span class="text-brand-primary underline">browse</span>';
        document.getElementById("upload-icon").setAttribute("data-lucide", "image-plus");
        
        form.classList.remove("hidden");
        scanner.classList.add("hidden");
        lucide.createIcons();
      }, 2500);
    }

    // Stock & substitution check helper
    function runStockAndAlternativeCheck() {
      const brand = document.getElementById("stock-checker-select").value;
      const box = document.getElementById("checker-result-box");
      
      if (!brand) {
        box.classList.add("hidden");
        return;
      }

      const equivalents = {
        "Calpol 650mg": { alt: "Dolo 650mg, Pacimol 650mg, Paracip 650mg", price: "₹32" },
        "Glycomet 500mg": { alt: "Metformin 500mg, Obimet 500mg, Met SMALL 500mg", price: "₹54" },
        "Pantocid 40mg": { alt: "Pan 40mg, Pantosec 40mg, Pantodac 40mg", price: "₹135" },
        "Lipvas 10mg": { alt: "Atorva 10mg, Storvas 10mg, Tonact 10mg", price: "₹110" },
        "Telma 40mg": { alt: "Telmisartan 40mg, Telsar 40mg, Telmikind 40mg", price: "₹215" }
      };

      const match = equivalents[brand];
      if (match) {
        document.getElementById("checked-med-name").innerText = brand;
        document.getElementById("checked-med-price").innerText = "MRP: " + match.price;
        document.getElementById("checked-med-alternatives").innerText = match.alt;
        box.classList.remove("hidden");
      }
      lucide.createIcons();
    }

    function addCheckedToWhatsApp() {
      const brand = document.getElementById("checked-med-name").innerText;
      const alt = document.getElementById("checked-med-alternatives").innerText;
      
      const msg = \`*GENERIC EQUIVALENT INQUIRY - PAB REMEDIES*\\n\\nI am checking stock and generic equivalent availability for *\${brand}*.\\n\\nCan you deliver generic options like: _\${alt}_ to my address?\`;
      window.open(\`https://wa.me/919888687080?text=\${encodeURIComponent(msg)}\`, "_blank");
    }
  </script>
</body>
</html>`;

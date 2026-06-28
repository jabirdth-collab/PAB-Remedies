/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Search, ShoppingBag, Plus, Minus, X, MessageSquare, AlertCircle } from "lucide-react";
import { Medicine, CartItem } from "../types";
import { MEDICINE_CATALOG } from "../data";

export default function MedicineSearch() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const categories = [
    "All",
    "Prescription Medicines",
    "OTC Medicines",
    "Diabetes",
    "Heart Care",
    "Nutrition",
    "Personal Care",
    "Baby Care",
    "Medical Devices"
  ];

  // Filtering logic
  const filteredMedicines = MEDICINE_CATALOG.filter((med) => {
    const matchesCategory = selectedCategory === "All" || med.category === selectedCategory;
    const matchesSearch =
      med.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      med.manufacturer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      med.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (medicine: Medicine) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.medicine.id === medicine.id);
      if (existing) {
        return prev.map((item) =>
          item.medicine.id === medicine.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { medicine, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleQtyChange = (medId: string, delta: number) => {
    setCart((prev) => {
      return prev
        .map((item) => {
          if (item.medicine.id === medId) {
            const nextQty = item.quantity + delta;
            return { ...item, quantity: nextQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  const cartTotal = cart.reduce((acc, item) => acc + item.medicine.price * item.quantity, 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;

    let text = `*NEW MEDICINE ORDER - PAB REMEDIES PATNA*\n`;
    text += `Shop No.1, Arya Kumar Road, Opp Parwati Mandir, Machuatoli\n\n`;
    text += `Please verify availability and dispatch these medicines:\n`;
    text += `--------------------------------------------------\n`;
    
    cart.forEach((item, index) => {
      const itemPrice = item.medicine.price * item.quantity;
      text += `${index + 1}. *${item.medicine.name}* (Qty: ${item.quantity}) - ₹${itemPrice}\n`;
      text += `   [${item.medicine.packSize} • ${item.medicine.category}]\n`;
    });

    text += `--------------------------------------------------\n`;
    text += `*ESTIMATED TOTAL:* ₹${cartTotal}\n\n`;
    text += `*Customer Details:*\n`;
    text += `Please call me back on this number to confirm delivery address.`;

    const encoded = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/919888687080?text=${encoded}`;
    window.open(whatsappUrl, "_blank");

    // Clear cart after checkout action
    setCart([]);
    setIsCartOpen(false);
  };

  return (
    <section id="catalog" className="py-16 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-[#0B8F72] font-bold tracking-widest uppercase text-xs">Direct Ordering</span>
          <h2 className="font-poppins font-bold text-3xl sm:text-4xl text-slate-900 mt-1">Browse & Search Medicines</h2>
          <p className="text-slate-500 mt-3 text-sm">
            Search our highly-stocked Patna inventory, view discounts, and build your digital WhatsApp order list instantly.
          </p>
        </div>

        {/* Real-time Filter & Search Input */}
        <div className="max-w-xl mx-auto mb-8">
          <div className="relative flex items-center bg-emerald-50/40 rounded-2xl p-1 shadow-sm border border-emerald-500/10 focus-within:border-[#0B8F72] transition-colors">
            <Search className="w-5 h-5 text-slate-400 ml-4 shrink-0" />
            <input
              type="text"
              placeholder="Search Calpol, Glycomet, Shelcal, Diabetes meds..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent border-0 px-3 py-3 text-sm focus:outline-none focus:ring-0 text-slate-800 placeholder:text-slate-400"
              id="med-search-input"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="text-slate-400 hover:text-slate-600 p-1.5"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Tabs list */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-full transition-all border cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#0B8F72] text-white border-transparent shadow-sm shadow-[#0B8F72]/20"
                  : "bg-white text-slate-600 hover:bg-emerald-50 border-slate-200"
              }`}
            >
              {cat === "All" ? "All Medicines" : cat}
            </button>
          ))}
        </div>

        {/* Dynamic Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" id="medicine-grid-container">
          {filteredMedicines.map((med) => (
            <div
              key={med.id}
              className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between"
              id={`med-card-${med.id}`}
            >
              {/* Card Top */}
              <div>
                <div className="flex justify-between items-start gap-2 mb-3">
                  <span className="text-[9px] bg-slate-100 text-slate-500 font-bold px-2.5 py-1 rounded-md uppercase tracking-wide">
                    {med.category}
                  </span>
                  {med.requiresPrescription && (
                    <span className="text-[9px] bg-red-50 text-red-600 font-bold px-2 py-1 rounded-md uppercase tracking-wide flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 text-red-600" /> Rx Required
                    </span>
                  )}
                </div>
                <h4 className="font-poppins font-bold text-slate-900 text-base">{med.name}</h4>
                <p className="text-xs text-slate-400 mt-1 font-medium">
                  {med.packSize} • {med.manufacturer}
                </p>
              </div>

              {/* Card Footer with Price and Button */}
              <div className="flex items-center justify-between mt-5 pt-3.5 border-t border-slate-50">
                <div>
                  <span className="text-[10px] text-slate-400 line-through block">
                    MRP: ₹{med.mrp}
                  </span>
                  <p className="text-base font-bold text-[#0B8F72]">₹{med.price}</p>
                </div>

                <button
                  onClick={() => handleAddToCart(med)}
                  className="bg-[#0B8F72] hover:bg-[#1B5E20] text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 shadow-sm"
                >
                  <Plus className="w-3.5 h-3.5" /> Add to Order
                </button>
              </div>
            </div>
          ))}

          {filteredMedicines.length === 0 && (
            <div className="col-span-full py-16 text-center text-slate-400 font-medium">
              No matching medicines found in our current search inventory.
              <p className="text-xs text-slate-400 mt-2">
                We stock 15,000+ items. Please call <strong>09888687080</strong> to verify live physical stock instantly!
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Floating Interactive Cart Drawer */}
      {cart.length > 0 && isCartOpen && (
        <div
          id="cart-overlay-drawer"
          className="fixed bottom-6 left-4 right-4 md:left-auto md:right-8 md:w-[380px] bg-slate-950 text-white rounded-3xl shadow-2xl p-5 border border-slate-800/80 z-50 animate-in fade-in slide-in-from-bottom-8 duration-300"
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="font-poppins font-bold text-xs tracking-wide uppercase flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-[#2ECC71]" /> My WhatsApp Order
            </span>
            <button
              onClick={() => setIsCartOpen(false)}
              className="text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-900"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Drawer Items List */}
          <div className="max-h-44 overflow-y-auto py-3 space-y-3 scrollbar-thin scrollbar-thumb-slate-800">
            {cart.map((item) => (
              <div
                key={item.medicine.id}
                className="flex justify-between items-center py-2 border-b border-slate-900"
              >
                <div>
                  <p className="font-semibold text-xs text-white leading-tight">
                    {item.medicine.name}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    ₹{item.medicine.price} x {item.quantity}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleQtyChange(item.medicine.id, -1)}
                    className="bg-slate-800 hover:bg-slate-700 text-white rounded w-5 h-5 flex items-center justify-center text-xs font-bold"
                  >
                    <Minus className="w-2.5 h-2.5" />
                  </button>
                  <span className="font-bold text-xs w-4 text-center">{item.quantity}</span>
                  <button
                    onClick={() => handleQtyChange(item.medicine.id, 1)}
                    className="bg-slate-800 hover:bg-slate-700 text-white rounded w-5 h-5 flex items-center justify-center text-xs font-bold"
                  >
                    <Plus className="w-2.5 h-2.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Checkout & Total */}
          <div className="border-t border-slate-800 pt-3">
            <div className="flex justify-between items-center text-xs mb-4">
              <span className="text-slate-400 font-medium">Total Estimated:</span>
              <span className="font-bold text-base text-[#2ECC71]">₹{cartTotal}</span>
            </div>
            <button
              onClick={handleCheckout}
              id="cart-whatsapp-submit"
              className="w-full bg-[#0B8F72] hover:bg-[#1B5E20] text-white py-3 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              <MessageSquare className="w-4 h-4" /> Send Order to WhatsApp
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

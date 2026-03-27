"use client";

import { Bell, ShoppingCart } from "lucide-react";

export default function Header() {
  return (
    <header className="w-full h-16 bg-white border-b border-gray-100 flex items-center justify-end px-6 gap-4">
      <button className="relative p-2 rounded-full hover:bg-gray-100 transition-colors">
        <Bell className="w-5 h-5 text-gray-500" />
      </button>
      <button className="relative p-2 rounded-full hover:bg-gray-100 transition-colors">
        <ShoppingCart className="w-5 h-5 text-gray-500" />
        <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-blue-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1">
          3
        </span>
      </button>

      <div className="w-px h-8 bg-gray-200" />

      <div className="flex items-center gap-3">
        <img
          src="https://daraportfolio.vercel.app/photo_2_2025-10-01_17-53-05.jpg"
          alt="Admin User"
          className="w-9 h-9 rounded-full object-cover"
        />
        <div className="flex flex-col leading-tight">
          <span className="text-sm font-semibold text-gray-800">
            Admin User
          </span>
          <span className="text-xs text-gray-400 uppercase tracking-wide">
            KSHRD
          </span>
        </div>
      </div>
    </header>
  );
}

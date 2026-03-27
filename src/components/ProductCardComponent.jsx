"use client";

import Link from "next/link";
import { Star, ArrowUpRight } from "lucide-react";

export default function ProductCard({ product }) {
  const fallbackImage =
    "https://cdn.dribbble.com/userupload/42336436/file/original-d650a9ce3f03d91c8a0e19736a2b7624.png?resize=1000x750&vertical=center";

  return (
    <div className="w-sm rounded-3xl bg-white shadow-lg overflow-hidden flex flex-col border">
      <div className="relative">
        <img
          src={product.imageUrl || fallbackImage}
          alt={product.name}
          className="w-full h-80 object-cover rounded-t-3xl"
        />
        <div className="absolute top-4 left-6 font-extrabold">
          <span className="uppercase text-white">NEW</span>
        </div>
        <div className="absolute top-12 left-4 flex items-center gap-2 bg-white rounded-full px-3 py-1 text-xs font-semibold shadow-md">
          <div className="flex items-center gap-1 text-yellow-400">
            <Star size={14} fill="yellow" />
            <span className="text-gray-600">{"4.9"}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col grow p-6">
        <span className="text-sm uppercase text-blue-600 font-semibold mb-1">
          {product.category || "Flagship Series"}
        </span>

        <div className="flex items-center justify-between font-bold text-lg mb-2">
          <h3 className="text-slate-900">{product.name}</h3>
          <span>${product.price}</span>
        </div>

        <p className="text-gray-500 grow line-clamp-2">{product.description}</p>

        <Link
          href={`/product/${product.productId}`}
          className="mt-6 inline-flex justify-center items-center gap-2 rounded-full bg-slate-900 py-3 text-white font-semibold hover:bg-blue-600 transition"
        >
          View Product
          <ArrowUpRight />
        </Link>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { ShoppingCart, Heart, Share2, ArrowLeft } from "lucide-react";

export const dynamic = "force-dynamic";
export default function ProductDetails({ product }) {
  const fallbackImage =
    "https://cdn.dribbble.com/userupload/42336436/file/original-d650a9ce3f03d91c8a0e19736a2b7624.png?resize=1000x750&vertical=center";

  const [quantity, setQuantity] = useState(1);

  const increment = () => setQuantity((q) => q + 1);
  const decrement = () => setQuantity((q) => Math.max(1, q - 1));

  const discountPrice = (amount) => amount / 0.8;

  return (
    <div className="flex flex-col md:flex-row gap-10 p-8 max-w-6xl mx-auto border shadow-md rounded-2xl">
      <div className="flex-1 rounded-2xl overflow-hidden bg-gray-100 relative">
        <img
          src={product.imageUrl || fallbackImage}
          alt={product.name}
          className="w-full h-full object-cover transition-all duration-700 hover:scale-105"
        />
        <div className="absolute top-4 left-4 z-10">
          <span className="bg-black/90 text-white px-3 py-1 rounded-full text-xs font-bold uppercase shadow-sm">
            NEW ARRIVAL
          </span>
        </div>
        <div className="absolute top-12 left-4 z-10">
          <span className="bg-cyan-400 text-cyan-700 px-3 py-1 rounded-full text-xs font-bold uppercase shadow-sm">
            FREE SHIPPING
          </span>
        </div>
        <div className="absolute top-4 right-4 z-10">
          <div className="bg-white text-black px-3 py-1 rounded-full uppercase shadow-sm">
            <Heart />
          </div>
        </div>
        <div className="absolute top-14 right-4 z-10">
          <div className="bg-white text-black px-3 py-1 rounded-full text-xs uppercase shadow-sm">
            <Share2 />
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-6">
        <a
          href="/product"
          className="text-md text-gray-500 hover:text-cyan-400 flex"
        >
          <ArrowLeft />
          {"  "}Back to Product
        </a>

        <span className="uppercase text-sm text-blue-600 font-semibold tracking-wider">
          {product.category || "Premium Experience"}
        </span>
        <h1 className="text-4xl font-extrabold">{product.name}</h1>

        <div className="flex items-center gap-4 text-chart-4xl font-bold">
          <span className="text-3xl">${product.price}</span>
          <div className="flex flex-col">
            <span className="text-gray-400  line-through text-xl">
              ${discountPrice(product.price)}
            </span>
            <span className="text-green-600 text-sm font-semibold">
              SAVE 20% TODAY
            </span>
          </div>
        </div>
        <div className="flex items-stretch">
          <div className="w-2 bg-cyan-200 rounded-4xl mr-3"></div>
          <p className="text-gray-600">{product.description}</p>
        </div>
        <div className="mt-6">
          <span className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wider">
            Select Quantity
          </span>
          <div className="inline-flex border rounded-lg overflow-hidden">
            <button
              onClick={decrement}
              className="px-4 py-2 bg-gray-200 hover:bg-gray-300 font-bold text-xl select-none"
            >
              –
            </button>
            <span className="px-6 py-2 bg-white font-semibold text-lg">
              {quantity}
            </span>
            <button
              onClick={increment}
              className="px-4 py-2 bg-gray-200 hover:bg-gray-300 font-bold text-xl select-none"
            >
              +
            </button>
          </div>
        </div>

        <div className="flex gap-4 mt-8">
          <button className="flex-1 bg-blue-600 text-white font-semibold py-3 rounded-lg shadow hover:bg-blue-700 transition flex items-center justify-center gap-2">
            <ShoppingCart />
            Add to Cart
          </button>
          <button className="flex-1 border border-gray-300 font-semibold py-3 rounded-lg hover:bg-gray-100 transition">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";
import { Home, Search } from "lucide-react";

export const dynamic = "force-dynamic";
export default function NotFound() {
  return (
    <div className=" flex flex-col items-center justify-center h-full bg-white px-4">
      <div className="relative flex items-center justify-center mb-6">
        <span
          className="select-none text-[160px] font-extrabold"
          style={{ color: "#e8eaf0" }}
        >
          404
        </span>
        <h1
          className="absolute text-3xl md:text-5xl font-extrabold text-[#111827] text-center leading-tight"
          style={{ fontFamily: "var(--font-dosis)" }}
        >
          Oops! Page not found.
        </h1>
      </div>

      <p className="text-center text-gray-400 text-base max-w-md mb-10 leading-relaxed">
        The page you are looking for might have been removed, had its name
        changed, or is temporarily unavailable. Don&apos;t worry, our products
        are still here!
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
        <Link
          href="/"
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-full transition-colors"
        >
          <Home className="w-4 h-4" />
          Back to Homepage
        </Link>

        <Link
          href="/product"
          className="flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-800 font-semibold px-6 py-3 rounded-full border border-gray-200 transition-colors"
        >
          <Search className="w-4 h-4" />
          Browse Products
        </Link>
      </div>

      <p className="text-sm text-gray-400">
        Need help?{" "}
        <Link href="/" className="text-blue-600 hover:underline font-medium">
          Contact Support
        </Link>
      </p>
    </div>
  );
}

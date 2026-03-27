import CustomerHomepageCardComponent from "@/components/CustomerHomepageCardComponent";
import ProductHomepageCardComponent from "@/components/ProductHomepageCardComponent";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex items-center justify-center gap-5 min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <ProductHomepageCardComponent />
      <CustomerHomepageCardComponent />
    </div>
  );
}

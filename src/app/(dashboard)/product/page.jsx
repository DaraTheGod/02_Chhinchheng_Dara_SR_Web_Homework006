import ProductCard from "@/components/ProductCardComponent";
import React from "react";

export default async function page() {
  const res = await fetch(
    "https://homework-api.noevchanmakara.site/api/v1/products",
  );
  const products = await res.json();
  console.log(products);
  return (
    <div className="p-5">
      <h1 className="text-4xl font-bold mb-4">List of All Product</h1>
      <div className="flex flex-wrap gap-5">
        {products.payload.map((product) => (
          <ProductCard key={product.productId} product={product} />
        ))}
      </div>
    </div>
  );
}

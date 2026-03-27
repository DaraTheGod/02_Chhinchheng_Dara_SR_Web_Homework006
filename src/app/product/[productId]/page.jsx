// app/products/[productId]/page.jsx
import ProductDetails from "@/components/ProductDetailComponent";

export default async function ProductPage({ params }) {
  const { productId } = await params;

  const res = await fetch(
    `https://homework-api.noevchanmakara.site/api/v1/products/${productId}`,
  );
  const data = await res.json();

  if (!data.payload) {
    return <div>Product not found</div>;
  }

  return (
    <div className="h-full w-full flex items-center justify-center">
      <ProductDetails product={data.payload} />
    </div>
  );
}

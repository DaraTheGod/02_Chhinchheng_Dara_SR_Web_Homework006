import CustomerDetail from "@/components/CustomerDetailComponent";

export const dynamic = "force-dynamic";
export default async function customerPage({ params }) {
  const { customerId } = await params;
  const res = await fetch(
    `https://homework-api.noevchanmakara.site/api/v1/customers/${customerId}`,
  );
  const data = await res.json();

  if (!data.payload) {
    return <div>customer not found</div>;
  }

  return (
    <div className="h-full w-full flex items-center justify-center">
      <CustomerDetail customer={data.payload} />
    </div>
  );
}

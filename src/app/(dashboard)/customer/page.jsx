import React from "react";
import CustomerTableComponent from "@/components/CustomerTableComponent";

async function page() {
  const res = await fetch(
    "https://homework-api.noevchanmakara.site/api/v1/customers",
  );
  const customers = await res.json();
  console.log("Customer: ", customers);
  return (
    <div className="p-5">
      <h1 className="text-4xl font-bold mb-4">List of All Customer</h1>
      <div>
        <CustomerTableComponent customers={customers.payload} />
      </div>
    </div>
  );
}

export default page;

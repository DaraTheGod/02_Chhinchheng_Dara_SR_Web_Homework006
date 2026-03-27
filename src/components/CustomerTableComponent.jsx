"use client";

import React from "react";
import Link from "next/link";
import { Calendar, Eye } from "lucide-react";

export default function CustomerTableComponent({ customers }) {
  return (
    <div className="w-full bg-white rounded-2xl shadow-sm p-4">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="text-gray-500 text-lg">
            <th className="py-3">Customer Name</th>
            <th className="py-3">Birthdate</th>
            <th className="py-3">Amount Spent</th>
            <th className="py-3 text-right pr-10">Action</th>
          </tr>
        </thead>
        <tbody>
          {customers?.map((customer) => (
            <tr
              key={customer.customerId}
              className="border-t hover:bg-gray-50 transition"
            >
              <td className="py-4">
                <div className="font-semibold text-gray-800">
                  {customer.firstName} {customer.lastName}
                </div>
                <div className="text-xs text-gray-400">
                  ID: {customer.customerId.slice(0, 8)}...
                </div>
              </td>

              <td className="py-4 text-gray-600 flex">
                <div className="pr-2">
                  <Calendar size={22} />
                </div>

                {customer.birthDate}
              </td>

              <td className="py-4">
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-md font-extrabold">
                  ${customer.moneySpent}
                </span>
              </td>

              <td className="py-4 text-right">
                <Link
                  href={`/customer/${customer.customerId}`}
                  className="border px-4 py-2 rounded-lg text-md hover:bg-gray-100 flex items-center gap-2 ml-auto w-fit"
                >
                  <div>
                    <Eye />
                  </div>
                  View Profile
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

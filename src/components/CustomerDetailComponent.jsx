"use client";

import Link from "next/link";
import { ArrowLeft, Calendar, User, Wallet } from "lucide-react";

export default function CustomerDetailComponent({ customer }) {
  return (
    <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-md overflow-hidden grid grid-cols-1 md:grid-cols-3">
      <div className="flex flex-col items-center justify-center bg-gray-50 p-8">
        <div className="w-42 h-42 rounded-full bg-gray-300 flex items-center justify-center text-4xl">
          <img
            src="https://static.vecteezy.com/system/resources/thumbnails/009/292/244/small/default-avatar-icon-of-social-media-user-vector.jpg"
            alt="Avatar"
            className="rounded-full transition-all duration-700 hover:scale-105 shadow-xl shadow-amber-100/50 hover:shadow-amber-300/50"
          />
        </div>
        <h2 className="mt-4 text-xl font-semibold text-gray-800">
          {customer.firstName} {customer.lastName}
        </h2>
      </div>
      <div className="col-span-2 p-8 space-y-6">
        <Link
          href="/customer"
          className="text-md text-gray-500 hover:text-yellow-500 flex"
        >
          <ArrowLeft />
          Back to Customer Table
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-sm text-gray-400 pb-2">FULL NAME</p>
            <div className="text-xl font-bold text-gray-800 flex">
              <div className="text-yellow-400 pr-2 pt-1">
                <User />
              </div>
              {customer.firstName} {customer.lastName}
            </div>
          </div>

          <div>
            <p className="text-sm text-gray-400 pb-2">TOTAL SPENT</p>
            <div className="text-xl font-bold flex">
              <div className="text-green-600 bg-green-100 p-2 pr-2 pt-1 rounded-full">
                <Wallet />
              </div>
              ${customer.moneySpent}
            </div>
          </div>

          <div>
            <p className="text-sm text-gray-400 pb-2">BIRTHDATE</p>
            <div className="text-xl font-bold text-gray-800 flex">
              <div className="text-yellow-400 pr-2 pt-1">
                <Calendar />
              </div>
              {customer.birthDate}
            </div>
          </div>

          <div>
            <p className="text-sm text-gray-400 pb-2">ACCOUNT ID</p>
            <p className="bg-gray-100 px-3 py-2 rounded-lg text-sm text-gray-600 break-all">
              {customer.customerId}
            </p>
          </div>
        </div>

        <div className="flex gap-4 pt-4">
          <button className="bg-slate-900 text-white px-6 py-3 rounded-xl hover:opacity-90 hover:bg-amber-400">
            Edit Profile
          </button>

          <button className="border border-red-300 bg-red-50 text-red-500 px-6 py-3 rounded-xl hover:text-red-800 hover:font-extrabold">
            Delete This User
          </button>
        </div>
      </div>
    </div>
  );
}

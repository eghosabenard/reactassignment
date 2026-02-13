import React from "react";

export default function DealsBanner() {
  return (
    <div className="w-full bg-[#f5f5f5] p-2 md:p-4">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-3 md:grid-cols-4">
        {/* Categories Sidebar */}
        <aside className="hidden rounded-lg bg-white p-4 shadow md:block">
          <ul className="space-y-3 text-sm text-gray-700">
            <li>Appliances</li>
            <li>Phones & Tablets</li>
            <li>Health & Beauty</li>
            <li>Home & Office</li>
            <li>Electronics</li>
            <li>Fashion</li>
            <li>Supermarket</li>
            <li>Computing</li>
            <li>Baby Products</li>
            <li>Gaming</li>
            <li>Musical Instruments</li>
            <li>Other Categories</li>
          </ul>
        </aside>

        {/* Main Banner */}
        <section className="relative col-span-1 overflow-hidden rounded-lg bg-[#6b3b8f] p-6 text-white md:col-span-2">
          <h1 className="text-2xl font-bold md:text-4xl">Top deals on TVs</h1>
          <div className="mt-4 inline-block rounded-full bg-orange-500 px-6 py-2 text-lg font-bold">
            Starting from ₦89,999
          </div>
          <p className="mt-4 text-sm opacity-90">Exclusive to Jumia</p>

          <img
            src="/mnt/data/07ec1f16-61f2-42fd-bb21-15f27656c760.png"
            alt="TV Deals"
            className="mt-6 w-full rounded-lg object-contain"
          />
        </section>

        {/* Right Promo Card */}
        <aside className="rounded-lg bg-orange-500 p-6 text-center text-white shadow">
          <h2 className="text-3xl font-bold">JUMIA</h2>
          <p className="mt-2 text-xl font-semibold">FORCE</p>
          <button className="mt-6 w-full rounded-lg bg-white py-2 font-semibold text-orange-500 transition hover:scale-105">
            JOIN NOW
          </button>
        </aside>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";

export default function MarketPage() {
  return (
    <div className="p-6 space-y-4">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Mercado</h1>
        <Link href="/" className="text-purple-600 hover:underline">
          ← Volver
        </Link>
      </header>

      <p className="text-gray-600">
        Aquí podrás ver las cartas en venta de otros usuarios y comprar las que quieras.
      </p>
    </div>
  );
}

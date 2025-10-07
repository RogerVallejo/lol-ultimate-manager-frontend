"use client";

import Link from "next/link";

export default function CardsPage() {
  return (
    <div className="p-6 space-y-4">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Mis Cartas</h1>
        <Link href="/" className="text-purple-600 hover:underline">
          ← Volver
        </Link>
      </header>

      <p className="text-gray-600">
        Aquí se listarán todas tus cartas agrupadas o filtradas.
      </p>
    </div>
  );
}

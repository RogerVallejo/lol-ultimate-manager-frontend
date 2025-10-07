"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";

export default function HomePage() {
  const user = useStore((s) => s.user);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-purple-900 to-gray-900 text-white">
      <h1 className="text-4xl font-extrabold mb-6">LoL Ultimate Manager</h1>

      {user ? (
        <div className="text-center">
          <p className="mb-4">👋 Bienvenido, {user.username}</p>
          <p className="mb-6">💰 Presupuesto: {user.budget}</p>
          <div className="flex gap-4 justify-center">
            <Link href="/packs" className="px-6 py-2 bg-blue-600 rounded-lg shadow hover:bg-blue-500">
              Abrir Sobres
            </Link>
            <Link href="/cards" className="px-6 py-2 bg-green-600 rounded-lg shadow hover:bg-green-500">
              Mis Cartas
            </Link>
            <Link href="/market" className="px-6 py-2 bg-yellow-600 rounded-lg shadow hover:bg-yellow-500">
              Mercado
            </Link>
          </div>
        </div>
      ) : (
        <Link href="/login" className="px-6 py-2 bg-blue-600 rounded-lg shadow hover:bg-blue-500">
          Iniciar Sesión
        </Link>
      )}
    </div>
  );
}

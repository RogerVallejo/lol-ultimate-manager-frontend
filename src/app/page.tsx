"use client";

import Link from "next/link";
import { useMe } from "@/lib/hooks";

export default function HomePage() {
  const { data: me, loading, error } = useMe();

  if (loading) return <div className="p-6">Cargando…</div>;
  if (error) return <div className="p-6 text-red-600">{error}</div>;

  if (!me) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Link href="/login" className="px-6 py-3 rounded-lg bg-purple-600 text-white">
          Iniciar sesión
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <section className="grid gap-4 sm:grid-cols-3">
        <div className="bg-white rounded-xl p-4 shadow">
          <p className="text-gray-500">Usuario</p>
          <p className="text-xl font-bold">{me.username}</p>
          <p className="text-sm text-gray-500">{me.email}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow">
          <p className="text-gray-500">Budget</p>
          <p className="text-2xl font-extrabold">💰 {me.budget}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow flex items-center justify-between">
          <div>
            <p className="text-gray-500">Colección</p>
            <p className="font-semibold">{me.totalCards} cartas</p>
          </div>
          <div>
            <p className="text-gray-500">Equipos</p>
            <p className="font-semibold">{me.totalTeams}</p>
          </div>
        </div>
      </section>

      <section className="bg-white rounded-xl p-4 shadow">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold">Últimos partidos</h2>
          <Link href="/match" className="text-sm text-purple-700 hover:underline">ver historial</Link>
        </div>

        {me.lastMatches?.length ? (
          <ul className="divide-y">
            {me.lastMatches.map((m) => (
              <li key={m.id} className="py-2 flex items-center justify-between">
                <span className="text-gray-700">
                  vs <strong>{m.rival}</strong> — {m.score}
                </span>
                <span className={
                  m.result === "victoria" ? "text-green-600 font-semibold"
                  : m.result === "derrota" ? "text-red-600 font-semibold"
                  : "text-gray-600 font-semibold"
                }>
                  {m.result}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">Aún no has jugado partidos.</p>
        )}
      </section>

      <section className="grid gap-3 sm:grid-cols-3">
        <Link href="/packs" className="bg-purple-600 hover:bg-purple-500 text-white rounded-xl p-4 text-center shadow">
          Abrir sobres
        </Link>
        <Link href="/cards" className="bg-green-600 hover:bg-green-500 text-white rounded-xl p-4 text-center shadow">
          Mis cartas
        </Link>
        <Link href="/market" className="bg-yellow-600 hover:bg-yellow-500 text-white rounded-xl p-4 text-center shadow">
          Mercado
        </Link>
      </section>
    </div>
  );
}

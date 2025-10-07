import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "LoL Ultimate Manager",
  description: "Juego estilo Ultimate Team pero de LoL",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        {/* Contenedor global con estilos */}
        <div className="min-h-screen flex flex-col bg-gray-100 text-gray-900">
          {/* Header */}
          <header className="bg-purple-800 text-white p-4 shadow-md">
            <h1 className="text-xl font-bold">LoL Ultimate Manager</h1>
          </header>

          {/* Contenido principal */}
          <main className="flex-1 p-6">{children}</main>

          {/* Footer */}
          <footer className="bg-gray-800 text-gray-200 text-center p-3">
            <p>© {new Date().getFullYear()} LoL Ultimate Manager</p>
          </footer>
        </div>
      </body>
    </html>
  );
}

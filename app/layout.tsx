import "./globals.css";
import { Inter } from "next/font/google";
import Link from "next/link"; // Importante para la navegación de Next.js
import {
  LayoutDashboard,
  BarChart3,
  Megaphone,
  Users,
  LineChart,
  Moon,
  Bell,
  ChevronDown,
  Search,
  Menu,
} from "lucide-react";

const inter = Inter({ subsets: ["latin"] });

// Componente NavItem mejorado con Link de Next.js
function NavItem({
  icon,
  label,
  href = "#",
  active,
}: {
  icon: React.ReactNode;
  label: string;
  href?: string;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      className={[
        "flex items-center gap-3 px-3 py-2 rounded-lg transition",
        active
          ? "bg-indigo-50 text-indigo-700 font-semibold"
          : "text-slate-700 hover:bg-slate-100 font-medium",
      ].join(" ")}
    >
      <span className={active ? "text-indigo-600" : "text-slate-500"}>
        {icon}
      </span>
      <span>{label}</span>
    </Link>
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      {/* bg-white pone el fondo blanco, text-black pone las letras negras */}
      <body className={`${inter.className} bg-white text-black`}>
        <div className="flex min-h-screen">
          {/* Sidebar: Cambié bg-white por border-black/10 para que resalte */}
          <aside className="w-72 bg-white border-r border-slate-200 flex flex-col">
            <div className="h-16 px-6 flex items-center gap-3 border-b border-slate-200">
              <div className="h-10 w-10 rounded-xl bg-indigo-600/10 flex items-center justify-center">
                <div className="h-5 w-5 rounded bg-indigo-600" />
              </div>
              {/* Texto del logo en negro */}
              <div className="font-bold text-xl tracking-tight text-black">Administrador</div>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4">
              {/* Títulos de sección en negro (antes eran plomos) */}
              <div className="text-[11px] tracking-wider font-bold text-black px-3 mb-2 uppercase">
                Menú Principal
              </div>
              <div className="space-y-1 text-sm">
                <NavItem
                  icon={<LayoutDashboard size={18} />}
                  label="Dashboard"
                  href="/"
                />
                
                <NavItem
                  icon={<Users size={18} />}
                  label="Jugadores"
                  href="/jugadores"
                />

                <NavItem 
  icon={<BarChart3 size={18} />} 
  label="Resultados" 
  href="/resultados" 
/>
              </div>

           

           
           
            </div>

            {/* Tarjeta de información inferior */}
            <div className="p-4 mt-auto">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-[10px] font-bold text-indigo-600 uppercase">Sistema Cognitivo</div>
                <div className="font-bold text-sm mt-1">Panel de Control</div>
                <div className="text-xs text-slate-500 mt-1">
                  Métricas de evolución v1.0
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col">
            {/* Topbar */}
            <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-10">
              <div className="flex items-center gap-3 w-full max-w-xl">
                <button className="h-10 w-10 rounded-lg border border-slate-200 hover:bg-slate-50 flex items-center justify-center transition">
                  <Menu size={18} className="text-slate-600" />
                </button>

                <div className="flex-1 relative">
                  <Search
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    className="w-full h-10 rounded-lg border border-slate-200 bg-slate-50/50 pl-10 pr-16 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition text-slate-900"
                    placeholder="Buscar jugador o comando... (⌘K)"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 ml-6">
                <button className="h-10 w-10 rounded-lg border border-slate-200 hover:bg-slate-50 flex items-center justify-center transition">
                  <Moon size={18} className="text-slate-600" />
                </button>

                <button className="h-10 w-10 rounded-lg border border-slate-200 hover:bg-slate-50 relative flex items-center justify-center transition">
                  <Bell size={18} className="text-slate-600" />
                  <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-orange-500 border-2 border-white" />
                </button>

                <div className="flex items-center gap-3 pl-3 border-l border-slate-200 ml-2">
                  <div className="h-9 w-9 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs font-bold">
                    AD
                  </div>
                  <div className="hidden md:block text-sm leading-tight">
                    <div className="font-bold flex items-center gap-1">
                      Admin <ChevronDown size={14} className="text-slate-500" />
                    </div>
                    <div className="text-[11px] text-slate-500">Administrador</div>
                  </div>
                </div>
              </div>
            </header>

            {/* Contenido dinámico */}
            <main className="flex-1 p-8">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
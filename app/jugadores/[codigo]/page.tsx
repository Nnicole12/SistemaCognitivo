
import { 
  ArrowLeft, 
  Calendar, 
  Trophy, 
  Gamepad2, 
  Star, 
  Clock, 
  ChevronRight,
  TrendingUp
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

type HistorialItem = {
  dificultad: "Facil" | "Medio" | "Dificil";
  fecha: string;
  juego: "Parejas" | "Topo" | "Completar";
  puntuacion: number;
  tiempo_jugado: number;
};

type Player = {
  codigo: string;
  nombre: string;
  apellido: string;
  fecha_registro: string;
  estadisticas: {
    mejor_puntuacion_global: number;
    puntuacion_total: number;
    total_juegos_jugados: number;
  };
  historial_juegos: HistorialItem[];
};

export default async function PlayerPage({
  params,
}: {
  params: Promise<{ codigo: string }>;
}) {
  const { codigo } = await params;

  // 1. Obtener datos del JSON (Asegúrate que el servidor esté corriendo)
  let player: Player | null = null;
  try {
    const res = await fetch(`http://localhost:3000/jugadores.json`, {
      cache: "no-store",
    });
    const data = await res.json();
    player = data[codigo] || Object.values(data).find((p: any) => p.codigo === codigo);
  } catch (error) {
    console.error("Error cargando el jugador:", error);
  }

  if (!player) {
    return notFound();
  }

  // 2. Ordenar historial (más reciente primero)
  const historialOrdenado = [...player.historial_juegos].sort(
    (a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime()
  );

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Navegación de migas de pan */}
      <nav className="flex items-center gap-2 text-sm text-slate-500 mb-2">
        <Link href="/" className="hover:text-indigo-600 transition">Dashboard</Link>
        <ChevronRight size={14} />
        <Link href="/jugadores" className="hover:text-indigo-600 transition">Jugadores</Link>
        <ChevronRight size={14} />
        <span className="text-slate-900 font-medium">{player.codigo}</span>
      </nav>

      {/* Header Principal */}
      <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <UsersIcon size={120} className="text-indigo-600" />
        </div>
        
        <div className="flex flex-col md:flex-row md:items-center gap-6 relative">
          <div className="h-24 w-24 rounded-2xl bg-indigo-600 flex items-center justify-center text-white text-4xl font-black shadow-lg shadow-indigo-200">
            {player.nombre[0]}{player.apellido[0]}
          </div>
          
          <div className="space-y-1">
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">
              {player.nombre} {player.apellido}
            </h1>
            <div className="flex flex-wrap gap-4 text-sm text-slate-500 font-medium">
              <span className="flex items-center gap-1.5">
                <Calendar size={16} className="text-indigo-500" />
                Registrado el {new Date(player.fecha_registro).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}
              </span>
              <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                ID: {player.codigo}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid de Estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatBox 
          label="Mejor Puntuación" 
          value={player.estadisticas.mejor_puntuacion_global.toLocaleString()} 
          icon={<Star className="text-amber-500" />} 
          sub="Récord histórico"
        />
        <StatBox 
          label="Puntos Totales" 
          value={player.estadisticas.puntuacion_total.toLocaleString()} 
          icon={<Trophy className="text-indigo-500" />} 
          sub="Acumulado"
        />
        <StatBox 
          label="Partidas Jugadas" 
          value={player.estadisticas.total_juegos_jugados} 
          icon={<Gamepad2 className="text-emerald-500" />} 
          sub="Sesiones completadas"
        />
      </div>

      {/* Tabla de Historial */}
      <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <h2 className="font-bold text-slate-900 flex items-center gap-2">
            <Clock size={18} className="text-slate-400" />
            Historial Reciente
          </h2>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            {historialOrdenado.length} Actividades
          </span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-slate-400 font-bold border-b border-slate-100">
                <th className="px-8 py-4 text-left uppercase tracking-wider text-[10px]">Fecha y Hora</th>
                <th className="px-8 py-4 text-left uppercase tracking-wider text-[10px]">Juego</th>
                <th className="px-8 py-4 text-left uppercase tracking-wider text-[10px]">Dificultad</th>
                <th className="px-8 py-4 text-center uppercase tracking-wider text-[10px]">Tiempo</th>
                <th className="px-8 py-4 text-right uppercase tracking-wider text-[10px]">Puntuación</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {historialOrdenado.map((h, i) => (
                <tr key={i} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="px-8 py-4 text-slate-600 font-medium">
                    {new Date(h.fecha).toLocaleString('es-ES', { dateStyle: 'medium', timeStyle: 'short' })}
                  </td>
                  <td className="px-8 py-4">
                    <span className="text-slate-900 font-bold">{h.juego}</span>
                  </td>
                  <td className="px-8 py-4">
                    <span className={`
                      px-3 py-1 rounded-lg text-[10px] font-black uppercase
                      ${h.dificultad === 'Dificil' ? 'bg-rose-50 text-rose-600' : 
                        h.dificultad === 'Medio' ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'}
                    `}>
                      {h.dificultad}
                    </span>
                  </td>
                  <td className="px-8 py-4 text-center text-slate-500 font-mono">
                    {h.tiempo_jugado}s
                  </td>
                  <td className="px-8 py-4 text-right">
                    <span className="text-indigo-600 font-black text-base">+{h.puntuacion}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Subcomponentes para organización
function StatBox({ label, value, icon, sub }: { label: string, value: string | number, icon: React.ReactNode, sub: string }) {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col justify-between group hover:border-indigo-200 transition-all">
      <div className="flex items-start justify-between">
        <div className="h-12 w-12 rounded-2xl bg-slate-50 flex items-center justify-center group-hover:bg-indigo-50 transition-colors">
          {icon}
        </div>
        <TrendingUp size={16} className="text-slate-200 group-hover:text-indigo-200" />
      </div>
      <div className="mt-4">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{label}</p>
        <p className="text-3xl font-black text-slate-900 mt-1">{value}</p>
        <p className="text-[10px] text-slate-400 mt-1 font-medium italic">{sub}</p>
      </div>
    </div>
  );
}

function UsersIcon({ size, className }: { size: number, className?: string }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
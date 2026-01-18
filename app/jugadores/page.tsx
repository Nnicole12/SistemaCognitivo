'use client';

import { Search, Users, ChevronRight, FileText } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
// Importamos el componente del botón que creamos antes
import BotonReporte from "@/components/BotonReporte";

// 1. Definición del tipo de datos
interface Player {
  codigo: string;
  nombre: string;
  apellido: string;
  estadisticas: {
    mejor_puntuacion_global: number;
    puntuacion_total: number;
    total_juegos_jugados: number;
  };
}

export default function ListaJugadoresPage() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // 2. Cargar datos del JSON
  // Dentro de tu useEffect en app/jugadores/page.tsx
useEffect(() => {
  async function cargarTodo() {
    const [resJugadores, resPrePost] = await Promise.all([
      fetch("/jugadores.json"),
      fetch("/prepost.json")
    ]);

    const dataJugadores = await resJugadores.json();
    const dataPrePost = await resPrePost.json();

    const listaJugadores = Array.isArray(dataJugadores) ? dataJugadores : Object.values(dataJugadores);
    const listaResultados = dataPrePost.jugadores || [];

    // Unimos los datos: buscamos los resultados de prepost para cada jugador
    const datosUnificados = listaJugadores.map(jugador => {
      const resultados = listaResultados.find((r: any) => r.codigo === jugador.codigo);
      return { ...jugador, resultados }; // Metemos el pre/post dentro del objeto jugador
    });

    setPlayers(datosUnificados);
    setLoading(false);
  }
  cargarTodo();
}, []);

  // 3. Lógica de filtrado
  const filteredPlayers = players.filter((p) =>
    `${p.nombre} ${p.apellido} ${p.codigo}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Título y Buscador */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Directorio de Jugadores
          </h1>
          <p className="text-slate-500 text-sm">
            Gestiona y analiza el rendimiento de todos los usuarios registrados.
          </p>
        </div>

        <div className="relative group">
          <Search 
            size={18} 
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" 
          />
          <input
            type="text"
            placeholder="Buscar por nombre o ID..."
            className="w-full md:w-80 h-11 bg-white border border-slate-200 rounded-xl pl-10 pr-4 text-sm outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all shadow-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Tabla de Jugadores */}
      <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100 text-slate-400 font-bold">
                <th className="px-6 py-4 text-left uppercase tracking-widest text-[10px]">Jugador</th>
                <th className="px-6 py-4 text-left uppercase tracking-widest text-[10px]">Identificador</th>
                <th className="px-6 py-4 text-center uppercase tracking-widest text-[10px]">Partidas</th>
                <th className="px-6 py-4 text-right uppercase tracking-widest text-[10px]">Récord</th>
                <th className="px-6 py-4 text-center uppercase tracking-widest text-[10px]">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-20 text-center text-slate-400 animate-pulse font-bold">
                    Cargando base de datos...
                  </td>
                </tr>
              ) : filteredPlayers.length > 0 ? (
                filteredPlayers.map((player) => (
                  <tr key={player.codigo} className="hover:bg-indigo-50/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-black flex items-center justify-center text-white font-bold text-xs uppercase shadow-md">
                          {player.nombre[0]}{player.apellido[0]}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-900 leading-tight">
                            {player.nombre} {player.apellido}
                          </span>
                          <span className="text-[10px] text-indigo-500 font-bold mt-0.5">ACTIVO</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-mono text-xs text-slate-500 font-bold italic">
                      {player.codigo}
                    </td>
                    <td className="px-6 py-4 text-center font-black text-slate-700">
                      {player.estadisticas.total_juegos_jugados}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex flex-col items-end">
                        <span className="font-black text-indigo-600 text-base leading-none">
                          {player.estadisticas.mejor_puntuacion_global.toLocaleString()}
                        </span>
                        <span className="text-[9px] text-slate-400 font-bold uppercase mt-1">pts acumulados</span>
                      </div>
                    </td>
                    
                    {/* COLUMNA DE ACCIONES CON EL BOTÓN DE REPORTE */}
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-3">
                        {/* Botón de Reporte PDF personalizado */}
                        <BotonReporte jugador={player} />
                        
                        {/* Botón de Ver Detalles */}
                        <Link 
                          href={`/jugadores/${player.codigo}`}
                          className="inline-flex items-center justify-center h-9 w-9 rounded-xl border border-slate-200 text-slate-400 hover:bg-black hover:text-white hover:border-black transition-all group-hover:scale-105"
                          title="Ver Perfil"
                        >
                          <ChevronRight size={18} />
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-20 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <Users size={40} className="text-slate-200" />
                      <p className="text-slate-400 font-medium">No se encontraron jugadores.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer Info */}
      <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase tracking-widest px-2">
        <div className="flex items-center gap-3">
          <span>Total: {players.length}</span>
          <span className="h-1 w-1 rounded-full bg-slate-300"></span>
          <span>Filtrados: {filteredPlayers.length}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
          Sincronizado
        </div>
      </div>
    </div>
  );
}
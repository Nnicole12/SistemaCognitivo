'use client';

import { Users, Boxes, TrendingUp, TrendingDown, LayoutDashboard, BarChart3 } from "lucide-react";
import { useEffect, useState } from "react";
// Importamos los componentes de la librería de gráficas
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

// Datos de ejemplo para la gráfica semanal (puedes luego traerlos de un JSON)
const dataSemanal = [
  { dia: 'Lun', partidas: 12 },
  { dia: 'Mar', partidas: 18 },
  { dia: 'Mie', partidas: 15 },
  { dia: 'Jue', partidas: 22 },
  { dia: 'Vie', partidas: 30 },
  { dia: 'Sab', partidas: 25 },
  { dia: 'Dom', partidas: 10 },
];

function StatCard({
  title,
  value,
  trend,
  trendType,
  icon,
}: {
  title: string;
  value: string | number;
  trend: string;
  trendType: "up" | "down";
  icon: React.ReactNode;
}) {
  const badge =
    trendType === "up"
      ? "bg-emerald-100 text-emerald-900"
      : "bg-rose-100 text-rose-900";

  const TrendIcon = trendType === "up" ? TrendingUp : TrendingDown;

  return (
    <div className="bg-white border border-slate-300 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="h-12 w-12 rounded-xl bg-white flex items-center justify-center border border-slate-200 shadow-sm">
        {icon}
      </div>
      <div className="mt-5 text-sm font-bold text-black uppercase tracking-tight">{title}</div>
      <div className="mt-2 flex items-end justify-between">
        <div className="text-3xl font-black tracking-tight text-black">
          {value}
        </div>
        <span className={`inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full ${badge}`}>
          <TrendIcon size={14} />
          {trend}
        </span>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const [totalPlayers, setTotalPlayers] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const response = await fetch("/jugadores.json");
        const data = await response.json();
        const playersArray = Object.values(data);
        setTotalPlayers(playersArray.length);
      } catch (error) {
        console.error("Error cargando estadísticas:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, []);

  return (
    <div className="space-y-8 bg-white min-h-screen p-2">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black text-black">Vista General</h1>
        <p className="text-black font-medium text-sm mt-1">Bienvenido al panel de control del Sistema Cognitivo.</p>
      </div>

      {/* Grid Superior: KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-3">
          <StatCard
            title="Total Jugadores"
            value={loading ? "..." : totalPlayers}
            trend="12.5%"
            trendType="up"
            icon={<Users size={24} className="text-indigo-600" />}
          />
        </div>

        <div className="lg:col-span-3">
          <StatCard
            title="Sesiones Hoy"
            value="156"
            trend="4.3%"
            trendType="down"
            icon={<Boxes size={24} className="text-black" />}
          />
        </div>

        {/* Objetivo Mensual */}
        <div className="lg:col-span-6 bg-white border border-slate-300 rounded-2xl p-6 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-black text-lg text-black">Objetivo Mensual</h3>
              <p className="text-xs text-black font-semibold mt-1">Cumplimiento de metas de entrenamiento</p>
            </div>
            <div className="h-8 w-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center shadow-sm">
              <TrendingUp size={16} className="text-emerald-600" />
            </div>
          </div>

          <div className="mt-8">
             <div className="flex justify-between mb-2">
                <span className="text-xs font-bold text-black">Progreso actual</span>
                <span className="text-xs font-bold text-indigo-700">75%</span>
             </div>
             <div className="w-full bg-slate-200 rounded-full h-4 overflow-hidden">
                <div className="bg-indigo-600 h-4 rounded-full transition-all duration-500" style={{ width: '75%' }}></div>
             </div>
          </div>
          <p className="mt-6 text-xs text-black font-bold italic text-center">* Datos actualizados hace 5 minutos</p>
        </div>
      </div>

      {/* Grid Inferior: Gráficos y Resumen */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* CONTENEDOR DE LA GRÁFICA */}
        <div className="lg:col-span-8 bg-white border border-slate-300 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <BarChart3 className="text-indigo-600" size={20} />
              <h3 className="font-black text-xl text-black">Actividad de la Semana</h3>
            </div>
            <select className="text-xs border-2 border-black rounded-lg p-2 font-black outline-none bg-white cursor-pointer">
                <option>Últimos 7 días</option>
                <option>Último mes</option>
            </select>
          </div>

          {/* Gráfico Real con Recharts */}
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataSemanal}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis 
                  dataKey="dia" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#000', fontSize: 12, fontWeight: 'bold'}} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#000', fontSize: 12, fontWeight: 'bold'}} 
                />
                <Tooltip 
                  cursor={{fill: '#f1f5f9'}}
                  contentStyle={{ borderRadius: '12px', border: '2px solid black', fontWeight: 'bold' }}
                />
                <Bar dataKey="partidas" radius={[6, 6, 0, 0]} barSize={40}>
                  {dataSemanal.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={index === 4 ? '#4f46e5' : '#000000'} // El viernes resalta en azul
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Métricas Rápidas */}
        <div className="lg:col-span-4 bg-white border border-slate-300 rounded-2xl p-6 shadow-sm flex flex-col">
          <h3 className="font-black text-xl text-black">Métricas Rápidas</h3>
          <p className="text-sm text-black font-medium mt-1">Rendimiento promedio global</p>

          <div className="mt-6 space-y-4 flex-1">
            <div className="p-4 rounded-xl border-2 border-black bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <p className="text-[10px] uppercase font-black text-black tracking-wider">Mejor Puntuación</p>
              <p className="text-2xl font-black text-indigo-700 mt-1">1,240 pts</p>
            </div>
            
            <div className="p-4 rounded-xl border-2 border-black bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <p className="text-[10px] uppercase font-black text-black tracking-wider">Tiempo Promedio</p>
              <p className="text-2xl font-black text-black mt-1">4m 12s</p>
            </div>

            <div className="p-4 rounded-xl border-2 border-indigo-600 bg-indigo-50 shadow-[4px_4px_0px_0px_rgba(79,70,229,1)]">
              <p className="text-[10px] uppercase font-black text-indigo-700 tracking-wider">Juegos Hoy</p>
              <p className="text-2xl font-black text-indigo-900 mt-1">12 partidas</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
"use client";
import React, { useState, useMemo, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, 
  ResponsiveContainer, AreaChart, Area, Cell,
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis 
} from 'recharts';
import { 
  Search, Zap, Brain, Target, TrendingUp, Users as UsersIcon, 
  Award, BarChart3, Activity
} from 'lucide-react';

export default function ResultadosPage() {
  const [data, setData] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState<"atencion" | "memoria" | "reaccion">("atencion");

  useEffect(() => {
    fetch('/prepost.json')
      .then(res => res.json())
      .then(json => setData(json))
      .catch(err => console.error("Error cargando datos:", err));
  }, []);

  const filteredPlayers = useMemo(() => {
    if (!data?.jugadores) return [];
    return data.jugadores.filter((j: any) => 
      j.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      j.codigo.includes(searchTerm)
    );
  }, [searchTerm, data]);

  const chartData = useMemo(() => {
    return filteredPlayers.map((j: any) => ({
      name: j.nombre.split(' ')[0],
      pre: j.evaluacion_inicial[activeCategory],
      post: j.evaluacion_final[activeCategory],
      mejora: j.mejora[activeCategory],
      fullName: j.nombre,
    }));
  }, [filteredPlayers, activeCategory]);

  const radarData = useMemo(() => {
    if (!data?.jugadores) return [];
    const categories = ["atencion", "memoria", "reaccion"];
    return categories.map(cat => ({
      subject: cat.toUpperCase(),
      Pre: data.jugadores.reduce((acc: any, curr: any) => acc + curr.evaluacion_inicial[cat], 0) / data.jugadores.length,
      Post: data.jugadores.reduce((acc: any, curr: any) => acc + curr.evaluacion_final[cat], 0) / data.jugadores.length,
    }));
  }, [data]);

  const stats = useMemo(() => {
    if (!data?.jugadores) return { total: 0, avgMejora: "0", topPerformer: null };
    const total = data.jugadores.length;
    const avgMejora = (data.jugadores.reduce((acc: any, curr: any) => acc + curr.mejora[activeCategory], 0) / total).toFixed(1);
    const topPerformer = [...data.jugadores].sort((a, b) => b.mejora[activeCategory] - a.mejora[activeCategory])[0];
    return { total, avgMejora, topPerformer };
  }, [activeCategory, data]);

  if (!data) return <div className="p-10 text-center font-black text-black">Cargando Panel de Control...</div>;

  return (
    <div className="p-6 bg-white min-h-screen space-y-6">
      
      {/* HEADER - Ajustado a Blanco y Negro */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white p-6 rounded-3xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 bg-black rounded-2xl flex items-center justify-center text-white">
            <BarChart3 size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-black text-black tracking-tight">Analytics Pro</h1>
            <p className="text-black text-xs font-black uppercase tracking-widest">Resultados Cognitivos</p>
          </div>
        </div>
        
        {/* BUSCADOR - LETRAS NEGRAS FUERTES */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-black" size={18} />
          <input 
            type="text"
            placeholder="Buscar por ID o Nombre..."
            className="pl-12 pr-4 py-3 rounded-2xl border-2 border-black bg-white text-black font-bold placeholder:text-slate-500 focus:ring-4 focus:ring-indigo-100 outline-none w-full lg:w-80 transition-all"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* KPI CARDS - Contraste alto */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-5">
          <div className="h-14 w-14 bg-slate-100 text-black border border-black rounded-2xl flex items-center justify-center"><UsersIcon size={28}/></div>
          <div><p className="text-black text-[10px] font-black uppercase">Equipo</p><p className="text-3xl font-black text-black">{stats.total}</p></div>
        </div>
        <div className="bg-white p-6 rounded-3xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-5">
          <div className="h-14 w-14 bg-emerald-100 text-emerald-900 border border-emerald-900 rounded-2xl flex items-center justify-center"><TrendingUp size={28}/></div>
          <div><p className="text-black text-[10px] font-black uppercase">Mejora Promedio</p><p className="text-3xl font-black text-emerald-600">+{stats.avgMejora}</p></div>
        </div>
        <div className="bg-indigo-600 p-6 rounded-3xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-5 text-white">
          <div className="h-14 w-14 bg-white/20 rounded-2xl flex items-center justify-center"><Award size={28}/></div>
          <div><p className="text-white text-[10px] font-black uppercase">Top Performer</p><p className="text-xl font-black truncate w-40">{stats.topPerformer?.nombre}</p></div>
        </div>
      </div>

      {/* SELECTOR - Botones negros */}
      <div className="bg-white p-2 rounded-2xl border-2 border-black shadow-sm flex gap-2">
        {(["atencion", "memoria", "reaccion"] as const).map((cat) => (
          <button 
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`flex-1 py-3 rounded-xl text-xs font-black transition-all uppercase tracking-widest border-2 ${
              activeCategory === cat ? 'bg-black text-white border-black' : 'hover:bg-slate-100 text-black border-transparent'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* GRÁFICAS */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 bg-white p-6 rounded-3xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center">
          <h3 className="font-black text-black mb-6 flex items-center gap-2 self-start"><Activity size={18} className="text-rose-600" /> Balance</h3>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#000" />
                <PolarAngleAxis dataKey="subject" tick={{fontSize: 10, fontWeight: '900', fill: '#000'}} />
                <Radar name="Inicial" dataKey="Pre" stroke="#666" fill="#666" fillOpacity={0.3} />
                <Radar name="Final" dataKey="Post" stroke="#6366f1" fill="#6366f1" fillOpacity={0.5} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-3 bg-white p-6 rounded-3xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <h3 className="font-black text-black mb-8 flex items-center gap-2"><Brain size={18} className="text-indigo-600"/> Evolución: {activeCategory}</h3>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ccc" />
                <XAxis dataKey="name" fontSize={10} tick={{fill: '#000', fontWeight: 'bold'}} axisLine={{stroke: '#000'}} />
                <YAxis fontSize={10} tick={{fill: '#000', fontWeight: 'bold'}} axisLine={{stroke: '#000'}} />
                <Tooltip contentStyle={{backgroundColor: '#fff', border: '2px solid #000'}} />
                <Area type="monotone" dataKey="pre" stroke="#000" fill="transparent" strokeWidth={2} strokeDasharray="5 5" />
                <Area type="monotone" dataKey="post" stroke="#6366f1" fill="#6366f1" fillOpacity={0.2} strokeWidth={4} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* RANKING - Letras Negras */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <h3 className="font-black text-black mb-6 flex items-center gap-2 uppercase text-[10px] tracking-widest"><Target size={18} className="text-emerald-600"/> Puntos Ganados</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ccc" />
                <XAxis dataKey="name" fontSize={10} tick={{fill: '#000', fontWeight: 'bold'}} />
                <YAxis fontSize={10} tick={{fill: '#000', fontWeight: 'bold'}} />
                <Tooltip cursor={{fill: '#f0f0f0'}} />
                <Bar dataKey="mejora" radius={[4, 4, 0, 0]} barSize={35}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.mejora >= 2 ? '#059669' : entry.mejora >= 0 ? '#4f46e5' : '#e11d48'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-3xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col overflow-hidden max-h-[400px]">
          <div className="p-5 border-b-2 border-black bg-slate-100">
            <h3 className="font-black text-black text-sm uppercase">Top Rankings</h3>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {filteredPlayers.map((j: any) => (
              <div key={j.codigo} className="flex items-center justify-between p-3 rounded-xl hover:bg-indigo-50 border border-transparent hover:border-black transition-all">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-black flex items-center justify-center font-black text-white text-[10px]">{j.codigo.slice(-2)}</div>
                  <h4 className="text-xs font-black text-black">{j.nombre}</h4>
                </div>
                <div className={`text-[10px] font-black px-2 py-1 rounded-md border ${j.mejora[activeCategory] >= 0 ? 'bg-emerald-50 border-emerald-600 text-emerald-700' : 'bg-rose-50 border-rose-600 text-rose-700'}`}>
                  {j.mejora[activeCategory] > 0 ? '+' : ''}{j.mejora[activeCategory]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
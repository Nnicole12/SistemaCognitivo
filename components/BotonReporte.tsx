'use client';
import { PDFDownloadLink } from '@react-pdf/renderer';
import { ReportePDF } from './ReportePDF';
import { FileText } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function BotonReporte({ jugador }: { jugador: any }) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return <button className="opacity-50 cursor-not-allowed px-4 py-2 bg-slate-100 rounded-lg text-xs font-bold border border-slate-300">Cargando...</button>;

  return (
    <PDFDownloadLink
      document={<ReportePDF jugador={jugador} />}
      fileName={`Reporte_${jugador.codigo}.pdf`}
    >
      {({ loading }) => (
        <button
          className={`flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-black transition-all font-black text-xs uppercase tracking-widest ${
            loading ? 'bg-slate-100' : 'bg-white hover:bg-black hover:text-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'
          }`}
        >
          <FileText size={14} />
          {loading ? 'Generando...' : 'Descargar PDF'}
        </button>
      )}
    </PDFDownloadLink>
  );
}
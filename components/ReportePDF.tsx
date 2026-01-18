'use client';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: { padding: 40, backgroundColor: '#FFFFFF' },
  header: { flexDirection: 'row', justifyContent: 'space-between', borderBottomWidth: 2, borderBottomColor: '#000', paddingBottom: 10, marginBottom: 20 },
  logoText: { fontSize: 18, fontWeight: 'bold', color: '#4F46E5' },
  
  sectionTitle: { fontSize: 11, fontWeight: 'bold', marginTop: 15, marginBottom: 10, textTransform: 'uppercase', color: '#1F2937' },
  
  // Tabla de datos
  table: { display: 'flex', width: 'auto', borderStyle: 'solid', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 4, overflow: 'hidden' },
  tableRow: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#E5E7EB', height: 25, alignItems: 'center' },
  tableCol: { width: '25%', fontSize: 9, textAlign: 'center' },
  headerBg: { backgroundColor: '#111827' },
  headerText: { color: '#FFFFFF', fontWeight: 'bold' },

  // --- GRÁFICA DE BARRAS COMPARATIVA ---
  chartContainer: { marginTop: 20, marginBottom: 10, padding: 10, backgroundColor: '#F9FAFB', borderRadius: 8 },
  chartRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  chartLabel: { width: 70, fontSize: 8, fontWeight: 'bold', color: '#374151' },
  barsWrapper: { flex: 1, flexDirection: 'column', gap: 2 },
  barInitial: { height: 8, backgroundColor: '#9CA3AF', borderRadius: 4 }, // Gris para Inicial
  barFinal: { height: 8, backgroundColor: '#4F46E5', borderRadius: 4 },   // Indigo para Final
  
  // --- RECOMENDACIONES ---
  recommendationBox: { 
    marginTop: 20, 
    padding: 15, 
    backgroundColor: '#F5F3FF', 
    borderRadius: 8, 
    borderLeftWidth: 4, 
    borderLeftColor: '#4F46E5',
    borderLeftStyle: 'solid'
  },
  recTitle: { fontSize: 10, fontWeight: 'bold', marginBottom: 5, color: '#4338CA' },
  recText: { fontSize: 9, color: '#374151', lineHeight: 1.5 },

  footer: { fontSize: 8, marginTop: 'auto', textAlign: 'center', color: '#9CA3AF', paddingTop: 10 }
});

export const ReportePDF = ({ jugador }: { jugador: any }) => {
  const h = jugador.estadisticas; 
  const r = jugador.resultados;

  // Función para generar recomendación dinámica basada en la mejora real
  const obtenerAnalisis = () => {
    if (!r || !r.mejora) return "Datos insuficientes para análisis.";
    
    const mejoraPromedio = (r.mejora.atencion + r.mejora.memoria + r.mejora.reaccion) / 3;

    if (mejoraPromedio >= 3) {
      return `Excelente evolución. El participante ${jugador.nombre} ha mostrado un incremento notable en sus capacidades cognitivas, especialmente en el área de mayor puntaje. Se recomienda mantener el entrenamiento actual y subir el nivel de dificultad en los juegos de atención.`;
    } else if (mejoraPromedio > 0) {
      return `Progreso constante. Se observa una mejora gradual. Se sugiere enfocar las próximas sesiones en el área de ${r.mejora.reaccion < r.mejora.atencion ? 'Reacción' : 'Memoria'} para equilibrar el perfil cognitivo del usuario.`;
    } else {
      return `Rendimiento estable. Aunque no hay un salto cuantitativo alto, la consistencia en los puntajes indica mantenimiento de las facultades. Se recomienda variar los horarios de juego para estimular la neuroplasticidad.`;
    }
  };

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Encabezado */}
        <View style={styles.header}>
          <View>
            <Text style={styles.logoText}>INTEGRA COGNITIVA</Text>
            <Text style={{ fontSize: 8, color: '#6B7280' }}>Reporte de Resultados Pre vs Post</Text>
          </View>
          <View style={{ textAlign: 'right' }}>
            <Text style={{ fontSize: 14, fontWeight: 'bold' }}>{jugador.nombre}</Text>
            <Text style={{ fontSize: 8 }}>ID: {jugador.codigo}</Text>
          </View>
        </View>

        {/* Resumen numérico */}
        <Text style={styles.sectionTitle}>Evolución de Capacidades</Text>
        <View style={styles.table}>
          <View style={[styles.tableRow, styles.headerBg]}>
            <Text style={[styles.tableCol, styles.headerText]}>Categoría</Text>
            <Text style={[styles.tableCol, styles.headerText]}>Pre-Test</Text>
            <Text style={[styles.tableCol, styles.headerText]}>Post-Test</Text>
            <Text style={[styles.tableCol, styles.headerText]}>Mejora</Text>
          </View>
          {['atencion', 'memoria', 'reaccion'].map((cat) => (
            <View key={cat} style={styles.tableRow}>
              <Text style={[styles.tableCol, { textTransform: 'capitalize' }]}>{cat}</Text>
              <Text style={styles.tableCol}>{r?.evaluacion_inicial?.[cat] || 0}</Text>
              <Text style={styles.tableCol}>{r?.evaluacion_final?.[cat] || 0}</Text>
              <Text style={[styles.tableCol, { fontWeight: 'bold', color: r?.mejora?.[cat] > 0 ? '#059669' : '#111827' }]}>
                {r?.mejora?.[cat] > 0 ? `+${r.mejora[cat]}` : r?.mejora?.[cat] || 0}
              </Text>
            </View>
          ))}
        </View>

        {/* Gráfica Visual de Barras Comparativas */}
        <Text style={styles.sectionTitle}>Comparativa Visual (Gris: Inicial | Azul: Final)</Text>
        <View style={styles.chartContainer}>
          {['atencion', 'memoria', 'reaccion'].map((cat) => {
            const valPre = (r?.evaluacion_inicial?.[cat] || 0) * 5; // Multiplicador para visualización
            const valPost = (r?.evaluacion_final?.[cat] || 0) * 5;
            return (
              <View key={cat} style={styles.chartRow}>
                <Text style={styles.chartLabel}>{cat.toUpperCase()}</Text>
                <View style={styles.barsWrapper}>
                  <View style={[styles.barInitial, { width: `${valPre}%` }]} />
                  <View style={[styles.barFinal, { width: `${valPost}%` }]} />
                </View>
              </View>
            );
          })}
        </View>

        {/* Sección de Recomendación */}
        <View style={styles.recommendationBox}>
          <Text style={styles.recTitle}>RECOMENDACIÓN PROFESIONAL:</Text>
          <Text style={styles.recText}>{obtenerAnalisis()}</Text>
        </View>

        <View style={styles.footer}>
          <Text>Este documento es un análisis automatizado de rendimiento cognitivo.</Text>
          <Text>Fecha de emisión: {new Date().toLocaleDateString()}</Text>
        </View>
      </Page>
    </Document>
  );
};
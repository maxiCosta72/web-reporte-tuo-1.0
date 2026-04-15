import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, BarChart3, Brain, CalendarDays, ChevronRight, Flame, LineChart, Target, TrendingUp } from 'lucide-react';

function TuoLogo() {
  return (
    <div className="inline-flex items-center" aria-label="TUO">
      <svg viewBox="0 0 320 110" className="h-12 w-auto md:h-14" role="img">
        <g fill="#9b83c0">
          <path d="M30 15c0-5 4-9 9-9h24c5 0 9 4 9 9v22h24c5 0 9 4 9 9v12c0 5-4 9-9 9H72v24c0 20 13 31 34 31h12c5 0 9 4 9 9v12c0 5-4 9-9 9h-14c-41 0-74-26-74-72V15z" />
          <path d="M140 46c0-5 4-9 9-9h24c5 0 9 4 9 9v44c0 20 13 31 33 31s33-11 33-31V46c0-5 4-9 9-9h24c5 0 9 4 9 9v44c0 45-33 72-75 72s-75-27-75-72V46z" />
          <path d="M268 17c42 0 76 34 76 76s-34 76-76 76-76-34-76-76 34-76 76-76zm0 34c-23 0-42 19-42 42s19 42 42 42 42-19 42-42-19-42-42-42z" transform="translate(-25 -5) scale(0.8) translate(70 20)" />
        </g>
        <circle cx="264" cy="56" r="18" fill="#5b3c98" />
      </svg>
    </div>
  );
}

const data = {
  tomas: {
    name: 'Tomás',
    age: 8,
    grade: '3° grado',
    profile: 'Perfil Lechuza',
    note: 'Comprende mejor con consignas breves y secuenciales.',
    periods: {
      '7d': {
        metrics: { understanding: 78, routine: 84, sessions: 5, autonomy: 72, alerts: 1, streak: 6 },
        trend: [61, 64, 68, 70, 73, 76, 78],
        week: [1, 1, 0, 1, 1, 1, 1],
        areas: [
          { key: 'mat', name: 'Matemática', score: 81, status: 'Domina', detail: 'Resuelve cálculos simples con seguridad y ya está listo para subir un nivel en problemas de dos pasos.' },
          { key: 'lec', name: 'Comprensión lectora', score: 73, status: 'En progreso', detail: 'Identifica la idea principal, pero todavía necesita apoyo para justificar respuestas con sus palabras.' },
          { key: 'cie', name: 'Ciencias', score: 68, status: 'En progreso', detail: 'Recuerda conceptos, aunque todavía mezcla causas y consecuencias en explicaciones orales.' },
          { key: 'ing', name: 'Inglés', score: 83, status: 'Domina', detail: 'Buen reconocimiento auditivo y vocabulario inicial consolidado.' },
        ],
        alerts: [
          'Se detectó duda repetida en consignas de más de un paso.',
          'Sostuvo la rutina sin supervisión directa en 5 de 7 días.',
          'Conviene reforzar lectura con preguntas abiertas cortas.',
        ],
        summary: 'Tomás sostuvo la rutina y mostró comprensión sólida en matemática e inglés. La principal oportunidad sigue estando en lectura: no necesita estudiar más tiempo, sino explicar mejor lo que entiende.',
      },
      '30d': {
        metrics: { understanding: 74, routine: 79, sessions: 18, autonomy: 68, alerts: 2, streak: 9 },
        trend: [54, 58, 61, 65, 68, 71, 74],
        week: [1, 1, 1, 0, 1, 1, 0],
        areas: [
          { key: 'mat', name: 'Matemática', score: 77, status: 'Domina', detail: 'Viene creciendo de forma sostenida y responde con mayor seguridad.' },
          { key: 'lec', name: 'Comprensión lectora', score: 70, status: 'En progreso', detail: 'Mejora en textos narrativos; todavía cuesta justificar respuestas con evidencia.' },
          { key: 'cie', name: 'Ciencias', score: 66, status: 'En progreso', detail: 'Necesita más práctica para explicar procesos y secuencias.' },
          { key: 'ing', name: 'Inglés', score: 80, status: 'Domina', detail: 'Buen avance en escucha y repetición guiada.' },
        ],
        alerts: [
          'El mejor crecimiento se dio con sesiones cortas y constantes.',
          'Lectura mejora, pero todavía no hay estabilidad en inferencias.',
          'Hubo 2 alertas tempranas por baja energía en fin de semana.',
        ],
        summary: 'En 30 días, Tomás consolidó más hábito y empezó a mostrar progreso verificable. El valor del reporte es que vuelve visible qué área necesita foco antes de que el rezago se acumule.',
      },
      '90d': {
        metrics: { understanding: 71, routine: 76, sessions: 46, autonomy: 64, alerts: 2, streak: 12 },
        trend: [46, 50, 55, 59, 63, 67, 71],
        week: [1, 1, 0, 1, 1, 0, 1],
        areas: [
          { key: 'mat', name: 'Matemática', score: 75, status: 'Domina', detail: 'La brecha inicial bajó y hoy responde con más confianza.' },
          { key: 'lec', name: 'Comprensión lectora', score: 68, status: 'En progreso', detail: 'Evolución positiva, todavía necesita sostener el avance por más semanas.' },
          { key: 'cie', name: 'Ciencias', score: 64, status: 'En progreso', detail: 'Mejora gradual con preguntas guiadas.' },
          { key: 'ing', name: 'Inglés', score: 78, status: 'Domina', detail: 'Se mantiene estable y responde bien al trabajo oral.' },
        ],
        alerts: [
          'El hábito se construyó con micro sesiones, no con bloques largos.',
          'Menos fricción familiar desde que el seguimiento se apoya en datos.',
          'La siguiente meta debería ser consolidar lectura durante 4 semanas.',
        ],
        summary: 'A 90 días, el cambio más importante no es solo el puntaje. Es la evidencia de continuidad, autonomía y una mejor identificación de dónde intervenir.',
      },
    },
  },
  sofia: {
    name: 'Sofía',
    age: 9,
    grade: '4° grado',
    profile: 'Perfil Delfín',
    note: 'Responde bien a desafíos suaves y feedback breve.',
    periods: {
      '7d': {
        metrics: { understanding: 84, routine: 77, sessions: 4, autonomy: 81, alerts: 0, streak: 4 },
        trend: [72, 74, 76, 79, 80, 82, 84],
        week: [1, 0, 1, 1, 0, 1, 1],
        areas: [
          { key: 'mat', name: 'Matemática', score: 88, status: 'Domina', detail: 'Muy buena comprensión de fracciones y operaciones básicas.' },
          { key: 'lec', name: 'Comprensión lectora', score: 86, status: 'Domina', detail: 'Explica ideas principales con claridad y buen vocabulario.' },
          { key: 'cie', name: 'Ciencias', score: 80, status: 'Domina', detail: 'Responde mejor cuando vincula conceptos con ejemplos cotidianos.' },
          { key: 'ing', name: 'Inglés', score: 73, status: 'En progreso', detail: 'Buen inicio, todavía necesita repetición oral frecuente.' },
        ],
        alerts: [
          'No hay alertas de riesgo esta semana.',
          'Podría beneficiarse de un nivel un poco más alto en matemática.',
          'La menor constancia aparece en días con actividades extra.',
        ],
        summary: 'Sofía tiene una base académica sólida. Acá TUO serviría menos para detectar rezago y más para sostener rutina y anticipar pequeñas caídas antes de que se noten.',
      },
      '30d': {
        metrics: { understanding: 81, routine: 74, sessions: 16, autonomy: 78, alerts: 1, streak: 7 },
        trend: [69, 71, 73, 76, 77, 79, 81],
        week: [1, 0, 1, 1, 0, 1, 0],
        areas: [
          { key: 'mat', name: 'Matemática', score: 85, status: 'Domina', detail: 'Buen nivel general y rápida respuesta ante consignas nuevas.' },
          { key: 'lec', name: 'Comprensión lectora', score: 84, status: 'Domina', detail: 'Muy buen desempeño en textos narrativos e informativos.' },
          { key: 'cie', name: 'Ciencias', score: 78, status: 'Domina', detail: 'Buen avance en explicaciones causales.' },
          { key: 'ing', name: 'Inglés', score: 70, status: 'En progreso', detail: 'Todavía necesita más frecuencia semanal para consolidar vocabulario.' },
        ],
        alerts: [
          'Se observan oscilaciones en constancia, no en comprensión.',
          'Con una sesión extra por semana podría estabilizar inglés más rápido.',
          'El perfil responde muy bien a devoluciones breves y positivas.',
        ],
        summary: 'En 30 días, Sofía sostuvo un nivel alto. El panel ayudaría a prevenir bajas de constancia y a personalizar mejor, incluso cuando no hay una laguna grave.',
      },
      '90d': {
        metrics: { understanding: 79, routine: 72, sessions: 43, autonomy: 76, alerts: 1, streak: 10 },
        trend: [61, 64, 68, 71, 73, 76, 79],
        week: [1, 0, 1, 1, 1, 0, 1],
        areas: [
          { key: 'mat', name: 'Matemática', score: 83, status: 'Domina', detail: 'Sostiene buen rendimiento incluso con menor supervisión.' },
          { key: 'lec', name: 'Comprensión lectora', score: 82, status: 'Domina', detail: 'Comprensión estable con buena explicación oral.' },
          { key: 'cie', name: 'Ciencias', score: 76, status: 'Domina', detail: 'Buena curva de progreso sostenido.' },
          { key: 'ing', name: 'Inglés', score: 68, status: 'En progreso', detail: 'La oportunidad principal sigue siendo la frecuencia, no la capacidad.' },
        ],
        alerts: [
          'El desafío es sostener hábito en semanas con agenda cargada.',
          'No se observan áreas en riesgo, sí oportunidades de mayor personalización.',
          'El reporte funciona mejor como sistema de prevención.',
        ],
        summary: 'A 90 días, la foto es clara: Sofía tiene muy buena comprensión general. El valor de la visualización está en convertir pequeñas señales en decisiones concretas.',
      },
    },
  },
  lucas: {
    name: 'Lucas',
    age: 7,
    grade: '2° grado',
    profile: 'Perfil Tigre',
    note: 'Necesita desafíos breves para sostener atención y evitar frustración.',
    periods: {
      '7d': {
        metrics: { understanding: 63, routine: 68, sessions: 4, autonomy: 57, alerts: 3, streak: 3 },
        trend: [50, 52, 54, 56, 58, 60, 63],
        week: [1, 1, 0, 1, 0, 1, 0],
        areas: [
          { key: 'mat', name: 'Matemática', score: 66, status: 'En progreso', detail: 'Reconoce operaciones simples, pero se apura y comete errores de atención.' },
          { key: 'lec', name: 'Comprensión lectora', score: 59, status: 'Riesgo', detail: 'Responde por memoria más que por comprensión del texto.' },
          { key: 'cie', name: 'Ciencias', score: 61, status: 'En progreso', detail: 'Entiende mejor cuando la pregunta se apoya en ejemplos concretos.' },
          { key: 'ing', name: 'Inglés', score: 65, status: 'En progreso', detail: 'Buen canal para sostener motivación y confianza.' },
        ],
        alerts: [
          'Riesgo temprano en comprensión lectora: responde sin justificar.',
          'La sesión rinde mejor cuando dura menos de 8 minutos.',
          'Necesita más pausas breves entre consignas.',
        ],
        summary: 'Lucas todavía no muestra dominio estable, pero el sistema ya podría detectar dónde está la laguna principal y qué formato de práctica le funciona mejor.',
      },
      '30d': {
        metrics: { understanding: 60, routine: 64, sessions: 15, autonomy: 54, alerts: 3, streak: 5 },
        trend: [43, 46, 49, 52, 55, 57, 60],
        week: [1, 0, 1, 0, 1, 1, 0],
        areas: [
          { key: 'mat', name: 'Matemática', score: 63, status: 'En progreso', detail: 'Mejoró velocidad de respuesta, falta consolidar precisión.' },
          { key: 'lec', name: 'Comprensión lectora', score: 56, status: 'Riesgo', detail: 'Necesita apoyo específico con preguntas abiertas y secuencias.' },
          { key: 'cie', name: 'Ciencias', score: 58, status: 'Riesgo', detail: 'Dificultad para recordar y conectar conceptos nuevos.' },
          { key: 'ing', name: 'Inglés', score: 64, status: 'En progreso', detail: 'Sigue siendo una entrada útil para reforzar hábito.' },
        ],
        alerts: [
          'Hay progreso, pero todavía no estabilidad suficiente.',
          'Las mejores sesiones ocurren a la misma hora y con menor ruido.',
          'Conviene priorizar lectura antes de sumar más contenido nuevo.',
        ],
        summary: 'En 30 días, Lucas mejora, pero necesita intervención guiada. La utilidad del panel es priorizar y actuar antes de que el rezago se acumule.',
      },
      '90d': {
        metrics: { understanding: 57, routine: 61, sessions: 39, autonomy: 51, alerts: 4, streak: 6 },
        trend: [37, 40, 44, 48, 51, 54, 57],
        week: [1, 1, 0, 0, 1, 1, 0],
        areas: [
          { key: 'mat', name: 'Matemática', score: 60, status: 'En progreso', detail: 'Curva mejor que al inicio, aunque todavía irregular.' },
          { key: 'lec', name: 'Comprensión lectora', score: 53, status: 'Riesgo', detail: 'La laguna se mantiene, pero ahora está identificada con claridad.' },
          { key: 'cie', name: 'Ciencias', score: 55, status: 'Riesgo', detail: 'Necesita explicaciones más graduales y práctica frecuente.' },
          { key: 'ing', name: 'Inglés', score: 61, status: 'En progreso', detail: 'Canal útil para reforzar confianza y engagement.' },
        ],
        alerts: [
          'La trazabilidad evita confundir esfuerzo con comprensión real.',
          'Se requiere refuerzo específico en lectura antes de elevar dificultad general.',
          'El siguiente objetivo debería ser sostener 3 semanas sin caída de rutina.',
        ],
        summary: 'La foto de 90 días muestra algo muy concreto: Lucas no necesita más de todo, sino un foco claro. TUO transformaría intuición familiar en evidencia accionable.',
      },
    },
  },
};

const statusTone = {
  Domina: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'En progreso': 'bg-amber-50 text-amber-700 border-amber-200',
  Riesgo: 'bg-rose-50 text-rose-700 border-rose-200',
};

function StatCard({ icon: Icon, title, value, suffix = '', subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="rounded-3xl border border-violet-100 bg-white p-4 shadow-sm"
    >
      <div className="mb-3 flex items-center justify-between">
        <div className="rounded-2xl bg-violet-50 p-2 text-violet-700">
          <Icon className="h-5 w-5" />
        </div>
        <span className="rounded-full bg-violet-50 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-violet-700">demo</span>
      </div>
      <div className="text-2xl font-bold text-slate-950">{value}{suffix}</div>
      <div className="mt-1 text-sm font-semibold text-slate-800">{title}</div>
      <div className="mt-1 text-xs leading-relaxed text-slate-500">{subtitle}</div>
    </motion.div>
  );
}

function TrendChart({ values }) {
  const width = 360;
  const height = 130;
  const pad = 18;
  const min = Math.min(...values) - 4;
  const max = Math.max(...values) + 4;
  const points = values
    .map((v, i) => {
      const x = pad + (i * (width - pad * 2)) / (values.length - 1);
      const y = height - pad - ((v - min) / (max - min || 1)) * (height - pad * 2);
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div className="rounded-3xl border border-violet-100 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="text-sm font-semibold text-slate-900">Evolución de comprensión</div>
          <div className="text-xs text-slate-500">Tendencia simulada del período seleccionado</div>
        </div>
        <LineChart className="h-4 w-4 text-violet-700" />
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} className="h-36 w-full">
        {[0, 1, 2, 3].map((i) => {
          const y = pad + (i * (height - pad * 2)) / 3;
          return <line key={i} x1="0" y1={y} x2={width} y2={y} stroke="#ede9fe" strokeDasharray="4 4" />;
        })}
        <polyline points={points} fill="none" stroke="#8b5cf6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        {values.map((v, i) => {
          const x = pad + (i * (width - pad * 2)) / (values.length - 1);
          const y = height - pad - ((v - min) / (max - min || 1)) * (height - pad * 2);
          return (
            <g key={`${v}-${i}`}>
              <circle cx={x} cy={y} r="4.5" fill="#ffffff" stroke="#8b5cf6" strokeWidth="3" />
              <text x={x} y={height - 2} textAnchor="middle" className="fill-slate-400 text-[10px]">{i + 1}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default function TuoDashboardVioletaEstable() {
  const [studentKey, setStudentKey] = useState('tomas');
  const [periodKey, setPeriodKey] = useState('30d');

  const student = data[studentKey];
  const period = student.periods[periodKey];
  const [areaKey, setAreaKey] = useState(period.areas[0].key);

  React.useEffect(() => {
    setAreaKey(data[studentKey].periods[periodKey].areas[0].key);
  }, [studentKey, periodKey]);

  const selectedArea = useMemo(() => period.areas.find((a) => a.key === areaKey) || period.areas[0], [period, areaKey]);

  const areaInsight =
    selectedArea.status === 'Riesgo'
      ? 'Acá el panel anticipa una laguna antes de que quede tapada por notas o por intuiciones.'
      : selectedArea.status === 'En progreso'
      ? 'Acá el panel muestra avance real, aunque todavía falta consolidación.'
      : 'Acá el panel no solo confirma dominio: también ayuda a subir exigencia en el momento correcto.';

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(139,92,246,0.12),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(196,181,253,0.25),transparent_26%),linear-gradient(180deg,#faf5ff_0%,#fcfbff_40%,#f5f3ff_100%)] text-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-6 md:px-8 md:py-8">
        <div className="mb-6 rounded-[30px] border border-violet-100 bg-white/95 p-5 shadow-sm md:p-6">
          <div className="mb-4 flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
            <div>
              <TuoLogo />
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-violet-700">
                Dashboard demo
              </div>
              <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
                Así podrían verse los reportes de aprendizaje en TUO
              </h1>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 md:text-base">
                Visualización demostrativa para mostrar a nuevas familias cómo podría verse el seguimiento de comprensión, hábito, autonomía y alertas. Todos los datos son simulados.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 xl:w-[360px]">
              <div className="rounded-2xl border border-violet-100 bg-violet-50 p-4">
                <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-700">Lectura principal</div>
                <div className="mt-1 text-sm font-medium text-slate-800">Comprensión real + rutina + alertas</div>
              </div>
              <div className="rounded-2xl border border-violet-100 bg-white p-4">
                <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">Uso sugerido</div>
                <div className="mt-1 text-sm font-medium text-slate-800">Landing, demo comercial o sección de producto</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-wrap gap-2">
              {Object.entries(data).map(([key, item]) => {
                const active = key === studentKey;
                return (
                  <button
                    key={key}
                    onClick={() => setStudentKey(key)}
                    className={`rounded-2xl border px-4 py-3 text-left transition ${active ? 'border-violet-300 bg-violet-600 text-white shadow-sm' : 'border-violet-100 bg-white text-slate-700 hover:border-violet-200 hover:bg-violet-50'}`}
                  >
                    <div className="text-sm font-semibold">{item.name}, {item.age} años</div>
                    <div className={`text-xs ${active ? 'text-violet-100' : 'text-slate-500'}`}>{item.grade} · {item.profile}</div>
                  </button>
                );
              })}
            </div>

            <div className="inline-flex rounded-2xl border border-violet-100 bg-white p-1">
              {[
                ['7d', '7 días'],
                ['30d', '30 días'],
                ['90d', '90 días'],
              ].map(([key, label]) => {
                const active = key === periodKey;
                return (
                  <button
                    key={key}
                    onClick={() => setPeriodKey(key)}
                    className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${active ? 'bg-slate-950 text-white' : 'text-slate-600 hover:bg-violet-50'}`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          <StatCard icon={Brain} title="Comprensión detectada" value={period.metrics.understanding} suffix="%" subtitle="No mide solo si responde, sino cuánto entiende y explica." />
          <StatCard icon={CalendarDays} title="Rutina sostenida" value={period.metrics.routine} suffix="%" subtitle="Muestra constancia semanal y continuidad de hábito." />
          <StatCard icon={Flame} title="Racha actual" value={period.metrics.streak} suffix=" días" subtitle="Señal simple para mostrar continuidad." />
          <StatCard icon={TrendingUp} title="Autonomía" value={period.metrics.autonomy} suffix="%" subtitle="Sesiones realizadas con poca o nula intervención adulta." />
          <StatCard icon={AlertTriangle} title="Alertas tempranas" value={period.metrics.alerts} subtitle="Áreas o patrones que conviene atender antes de que se acumulen." />
        </div>

        <div className="mt-4 grid gap-4 xl:grid-cols-12">
          <div className="space-y-4 xl:col-span-8">
            <div className="grid gap-4 lg:grid-cols-12">
              <div className="rounded-3xl border border-violet-100 bg-white p-5 shadow-sm lg:col-span-7">
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div>
                    <div className="text-sm font-semibold text-slate-900">Mapa de aprendizaje</div>
                    <div className="text-xs text-slate-500">Seleccioná un área para ver cómo se traduciría el desempeño en lectura accionable.</div>
                  </div>
                  <div className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">{student.name} · {student.grade}</div>
                </div>

                <div className="space-y-3">
                  {period.areas.map((area) => {
                    const active = area.key === areaKey;
                    return (
                      <button
                        key={area.key}
                        onClick={() => setAreaKey(area.key)}
                        className={`w-full rounded-2xl border p-3 text-left transition ${active ? 'border-violet-300 bg-violet-50' : 'border-slate-100 bg-white hover:border-violet-200 hover:bg-violet-50/50'}`}
                      >
                        <div className="mb-2 flex items-center justify-between gap-3">
                          <div>
                            <div className="font-semibold text-slate-900">{area.name}</div>
                            <div className="text-xs text-slate-500">Puntaje estimado del período</div>
                          </div>
                          <div className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${statusTone[area.status]}`}>{area.status}</div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                            <div className="h-full rounded-full bg-gradient-to-r from-violet-300 to-violet-600" style={{ width: `${area.score}%` }} />
                          </div>
                          <div className="min-w-10 text-right text-sm font-bold text-slate-800">{area.score}%</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-3xl border border-violet-100 bg-white p-5 shadow-sm lg:col-span-5">
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-slate-900">Detalle del área</div>
                    <div className="text-xs text-slate-500">Interpretación para familia</div>
                  </div>
                  <div className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${statusTone[selectedArea.status]}`}>{selectedArea.status}</div>
                </div>

                <div className="rounded-2xl bg-violet-50 p-4">
                  <div className="text-lg font-semibold text-slate-950">{selectedArea.name}</div>
                  <div className="mt-2 text-sm leading-relaxed text-slate-600">{selectedArea.detail}</div>
                </div>

                <div className="mt-4 rounded-2xl border border-slate-100 bg-slate-50 p-4">
                  <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-800">
                    <Target className="h-4 w-4 text-violet-700" />
                    Qué vuelve visible TUO
                  </div>
                  <div className="text-sm leading-relaxed text-slate-600">{areaInsight}</div>
                </div>

                <div className="mt-4 rounded-2xl border border-slate-100 p-4">
                  <div className="mb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">Perfil activo</div>
                  <div className="text-sm font-semibold text-slate-900">{student.profile}</div>
                  <div className="mt-1 text-sm leading-relaxed text-slate-600">{student.note}</div>
                </div>
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <TrendChart values={period.trend} />
              </div>

              <div className="rounded-3xl border border-violet-100 bg-white p-5 shadow-sm lg:col-span-5">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-slate-900">Rutina semanal</div>
                    <div className="text-xs text-slate-500">Micro sesiones breves, no estudio largo</div>
                  </div>
                  <BarChart3 className="h-4 w-4 text-violet-700" />
                </div>

                <div className="grid grid-cols-7 gap-2">
                  {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((d, i) => {
                    const done = period.week[i] === 1;
                    return (
                      <div key={d} className="text-center">
                        <div className="mb-2 text-xs font-semibold text-slate-400">{d}</div>
                        <div className={`flex h-12 items-center justify-center rounded-2xl border text-sm font-bold ${done ? 'border-violet-300 bg-violet-600 text-white' : 'border-slate-200 bg-slate-50 text-slate-400'}`}>
                          {done ? '✓' : '–'}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4 xl:col-span-4">
            <div className="rounded-3xl border border-violet-100 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-900">
                <AlertTriangle className="h-4 w-4 text-violet-700" /> Alertas inteligentes
              </div>
              <div className="space-y-3">
                {period.alerts.map((item, idx) => (
                  <div key={idx} className="rounded-2xl border border-slate-100 bg-slate-50 p-3 text-sm leading-relaxed text-slate-600">
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-slate-950 p-5 text-white shadow-sm">
              <div className="mb-3 text-sm font-semibold text-violet-300">Resumen para madres y padres</div>
              <div className="text-sm leading-relaxed text-slate-200">{period.summary}</div>
              <div className="mt-4 rounded-2xl bg-white/10 p-4 text-sm leading-relaxed text-slate-200">
                <span className="font-semibold text-white">Lectura clave:</span> el valor del reporte no es mostrar un número aislado, sino transformar datos en claridad práctica para decidir qué acompañar, qué reforzar y qué ya puede escalarse.
              </div>
            </div>

            <div className="rounded-3xl border border-violet-100 bg-white p-5 shadow-sm">
              <div className="mb-3 text-sm font-semibold text-slate-900">Qué comunica esta demo</div>
              <div className="space-y-3 text-sm text-slate-600">
                <div className="rounded-2xl bg-violet-50 p-3">Dónde domina de verdad</div>
                <div className="rounded-2xl bg-violet-50 p-3">Dónde está en progreso</div>
                <div className="rounded-2xl bg-violet-50 p-3">Dónde aparece una alerta antes de que el rezago se acumule</div>
                <div className="rounded-2xl bg-violet-50 p-3">Cómo evoluciona la rutina con el tiempo</div>
              </div>

              <button className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-700">
                Ver cómo sería mi reporte
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

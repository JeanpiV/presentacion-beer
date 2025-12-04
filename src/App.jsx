import React, { useState } from 'react';
import { 
  Network, 
  Activity, 
  Brain, 
  Eye, 
  ShieldAlert, 
  Layers, 
  ArrowRight, 
  Menu, 
  X,
  Cpu,
  Scale,
  GitMerge,
  Globe,
  Users,
  Info,
  Zap,
  RefreshCw,
  Filter,
  Megaphone,
  CheckCircle,
  AlertTriangle,
  Search,
  Lightbulb,
  Check,
  ImageIcon,
  MousePointerClick
} from 'lucide-react';

// --- COMPONENTES AUXILIARES ---

const SectionTitle = ({ children, subtitle }) => (
  <div className="mb-4 border-l-4 border-blue-500 pl-4 animate-slideIn flex-shrink-0">
    <h2 className="text-xl md:text-2xl font-bold text-slate-800">{children}</h2>
    {subtitle && <p className="text-slate-500 text-xs md:text-sm">{subtitle}</p>}
  </div>
);

const DetailCard = ({ title, children, icon: Icon, className = "", onClick, active }) => (
  <div 
    onClick={onClick}
    className={`p-3 rounded-lg border shadow-sm transition-all duration-300 cursor-pointer ${className} 
      ${active 
        ? 'bg-blue-50 border-blue-500 ring-1 ring-blue-500 shadow-md transform scale-[1.02]' 
        : 'bg-white border-slate-200 hover:border-blue-300 hover:shadow-md'
      }`}
  >
    <div className="flex items-center gap-2 mb-1">
      {Icon && <Icon className={`w-4 h-4 flex-shrink-0 ${active ? 'text-blue-700' : 'text-blue-600'}`} />}
      <h4 className={`font-bold text-sm ${active ? 'text-blue-800' : 'text-slate-700'}`}>{title}</h4>
    </div>
    <div className="text-slate-600 text-xs leading-relaxed">{children}</div>
  </div>
);

const SupportImage = ({ src, caption, height = "h-32" }) => (
  <div className={`relative w-full ${height} rounded-lg overflow-hidden mb-4 border border-slate-200 shadow-sm group shrink-0`}>
    <img src={src} alt="Visual Support" className="w-full h-full object-cover group-hover:scale-105 transition duration-700" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-2">
       <p className="text-white text-[10px] font-medium flex items-center gap-1">
         <ImageIcon className="w-3 h-3" /> {caption}
       </p>
    </div>
  </div>
);

// --- VISTA 1.1: MATRIZ DE BEER (MEJORADA MÓVIL) ---

const MatrixView = () => {
  const [activeQuad, setActiveQuad] = useState('prob-complex');

  const content = {
    'det-simple': { title: 'Simple / Determinista', ex: 'Cierre de ventana, Billar', desc: 'Sistemas predecibles. Gestión lineal posible.' },
    'det-complex': { title: 'Complejo / Determinista', ex: 'Computadoras, Sistema Planetario', desc: 'Millones de partes, pero calculables.' },
    'prob-simple': { title: 'Simple / Probabilístico', ex: 'Lanzamiento de moneda, Medusas', desc: 'Pocas variables, comportamiento estadístico.' },
    'prob-complex': { title: 'Excesivamente Complejo / Probabilístico', ex: 'LA EMPRESA, ECONOMÍA, CEREBRO', desc: 'Indefinible en detalle. Requiere manejo de variedad.' },
  };

  return (
    <div className="h-full flex flex-col overflow-hidden">
      <SectionTitle subtitle="1.1 Naturaleza de los Sistemas">Fundamentos Epistemológicos</SectionTitle>
      
      <div className="flex flex-col lg:flex-row gap-6 h-full min-h-0 overflow-y-auto lg:overflow-hidden p-1">
        {/* Columna Texto */}
        <div className="lg:w-1/2 flex flex-col gap-4 overflow-y-visible lg:overflow-y-auto pr-0 lg:pr-2 shrink-0">
          <SupportImage 
            src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80" 
            caption="La complejidad moderna requiere nuevas herramientas"
            height="h-32 md:h-40"
          />
          
          <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-1 flex items-center gap-2 text-sm">
              <AlertTriangle className="w-4 h-4 text-orange-500" />
              La Ilusión del Control
            </h3>
            <p className="text-slate-600 text-xs leading-relaxed mb-2">
              Error categórico: Gestionar sistemas probabilísticos (empresas) con herramientas deterministas (organigramas).
            </p>
            <p className="text-slate-600 text-xs border-l-4 border-orange-200 pl-2 italic">
              "La viabilidad es manejo de complejidad, no de fuerza."
            </p>
          </div>

          <div className="p-4 bg-white shadow-md border-t-4 border-blue-600 rounded-lg transition-all animate-fadeIn">
            <h4 className="font-bold text-lg mb-1 text-slate-800">{content[activeQuad].title}</h4>
            <p className="text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide">Ej: {content[activeQuad].ex}</p>
            <p className="text-slate-700 text-sm">{content[activeQuad].desc}</p>
          </div>
        </div>

        {/* Columna Matriz */}
        <div className="lg:w-1/2 flex items-center justify-center p-4 bg-slate-50 rounded-xl border border-slate-200 min-h-[350px] shrink-0">
            <div className="relative pt-6 pl-6 w-full max-w-[350px] aspect-square">
                {/* ETIQUETAS */}
                <div className="absolute top-0 left-6 right-0 flex justify-around text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-widest">
                    <span className="w-1/2 text-center">Simple</span>
                    <span className="w-1/2 text-center">Complejo</span>
                </div>
                <div className="absolute left-0 top-6 bottom-0 flex flex-col justify-around text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-widest">
                    <span className="h-1/2 flex items-center justify-center -rotate-90 w-6">Determinista</span>
                    <span className="h-1/2 flex items-center justify-center -rotate-90 w-6">Probabilístico</span>
                </div>

                {/* GRID DE BOTONES */}
                <div className="grid grid-cols-2 grid-rows-2 gap-2 h-full w-full">
                    <button onClick={() => setActiveQuad('det-simple')} className={`rounded-lg p-2 flex flex-col justify-center items-center text-center transition-all border-2 ${activeQuad === 'det-simple' ? 'bg-blue-100 border-blue-500 shadow-inner' : 'bg-white border-transparent shadow-sm'}`}>
                         <div className="text-[10px] font-bold text-slate-400">Mecánico</div>
                    </button>
                    <button onClick={() => setActiveQuad('det-complex')} className={`rounded-lg p-2 flex flex-col justify-center items-center text-center transition-all border-2 ${activeQuad === 'det-complex' ? 'bg-blue-100 border-blue-500 shadow-inner' : 'bg-white border-transparent shadow-sm'}`}>
                         <Cpu className="w-5 h-5 text-slate-400 mb-1" />
                    </button>
                    <button onClick={() => setActiveQuad('prob-simple')} className={`rounded-lg p-2 flex flex-col justify-center items-center text-center transition-all border-2 ${activeQuad === 'prob-simple' ? 'bg-blue-100 border-blue-500 shadow-inner' : 'bg-white border-transparent shadow-sm'}`}>
                         <Activity className="w-5 h-5 text-slate-400 mb-1" />
                    </button>
                    <button onClick={() => setActiveQuad('prob-complex')} className={`rounded-lg p-2 flex flex-col justify-center items-center text-center transition-all border-2 ${activeQuad === 'prob-complex' ? 'bg-purple-600 border-purple-800 text-white shadow-xl scale-105 z-10' : 'bg-slate-800 border-transparent text-slate-400'}`}>
                         <Brain className="w-6 h-6 mb-1" />
                         <span className="font-bold text-[10px] leading-tight">DOMINIO<br/>GESTIÓN</span>
                    </button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

// --- VISTA 1.2: INGENIERÍA DE VARIEDAD (MEJORADA MÓVIL) ---

const VarietyEngineeringView = () => {
    return (
        <div className="h-full flex flex-col overflow-hidden">
            <SectionTitle subtitle="1.3 La Ley de Ashby">Ingeniería de Variedad</SectionTitle>
            
            <div className="flex flex-col md:flex-row gap-6 h-full min-h-0 overflow-y-auto md:overflow-hidden p-1">
                <div className="md:w-1/2 flex flex-col gap-4 overflow-visible md:overflow-y-auto pr-0 md:pr-2 shrink-0">
                    <SupportImage 
                        src="https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&w=800&q=80" 
                        caption="Equilibrio entre variedad interna y externa"
                        height="h-32"
                    />

                    <div className="bg-purple-600 text-white p-5 rounded-xl shadow-lg shrink-0">
                        <h3 className="text-lg font-bold flex items-center gap-2 mb-2">
                            <Scale className="w-5 h-5" /> Ley de Variedad
                        </h3>
                        <p className="text-base font-light italic text-purple-100 text-center py-2">
                            "Solo la variedad puede absorber variedad"
                        </p>
                        <div className="bg-purple-800/50 p-2 rounded-lg font-mono text-center text-xs">
                            V(Entorno) ≥ V(Sistema) ≥ V(Gestión)
                        </div>
                    </div>

                    <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
                        <h4 className="font-bold text-slate-800 text-sm mb-2">La Ecuación Fundamental</h4>
                        <p className="text-xs text-slate-600 mb-3">
                            Si el entorno cambia más rápido de lo que la empresa puede adaptarse, el sistema explota. La gerencia debe igualar la variedad del entorno.
                        </p>
                    </div>
                </div>

                <div className="md:w-1/2 flex flex-col gap-3 overflow-visible md:overflow-y-auto pr-0 md:pr-2">
                    <h4 className="font-bold text-slate-700 text-sm">Herramientas de Equilibrio (Channels)</h4>
                    
                    <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500 shadow-sm">
                        <h5 className="font-bold text-blue-800 text-sm flex items-center gap-2 mb-2">
                            <Filter className="w-4 h-4" /> Atenuadores (Reducen Entrada)
                        </h5>
                        <p className="text-xs text-slate-700 leading-relaxed mb-2">
                            Mecanismos que filtran la complejidad del entorno para que no sature al sistema. "Ignoramos lo irrelevante para ver lo importante".
                        </p>
                        <ul className="list-disc list-inside text-[10px] text-slate-600 space-y-1 ml-1">
                            <li><strong>Agregación:</strong> Ver promedios en vez de datos crudos.</li>
                            <li><strong>Estandarización:</strong> Reglas y procesos fijos.</li>
                            <li><strong>Gestión por Excepción:</strong> Solo reportar lo que sale mal.</li>
                        </ul>
                    </div>

                    <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500 shadow-sm">
                        <h5 className="font-bold text-green-800 text-sm flex items-center gap-2 mb-2">
                            <Megaphone className="w-4 h-4" /> Amplificadores (Potencian Salida)
                        </h5>
                        <p className="text-xs text-slate-700 leading-relaxed mb-2">
                            Herramientas que multiplican la capacidad de respuesta del sistema hacia el entorno. "Hacer más con los mismos recursos".
                        </p>
                        <ul className="list-disc list-inside text-[10px] text-slate-600 space-y-1 ml-1">
                            <li><strong>Tecnología:</strong> Automatización y Software.</li>
                            <li><strong>Empowerment:</strong> Delegar poder de decisión a S1.</li>
                            <li><strong>Marca/Valores:</strong> Coordinación implícita masiva.</li>
                        </ul>
                    </div>
                    
                    <div className="bg-red-50 p-3 rounded border border-red-100 text-[10px] text-red-800 mt-2">
                        <strong>Riesgo Crítico:</strong> Diseñar atenuadores que filtren señales vitales lleva a la "Pura Ignorancia" y al colapso sorpresa.
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- VISTA 2.0: VSM (MEJORADA MÓVIL) ---

const VSMView = () => {
  const [activeSystem, setActiveSystem] = useState(null);

  const systems = {
    s1: { title: 'S1: Operación', subtitle: 'Autonomía', desc: 'Unidades operativas que realizan la función primaria. Deben tener máxima autonomía.', mechanism: 'Amplificadores propios.', risk: 'Micro-gestión central.', color: 'text-green-600', bg: 'bg-green-100', borderColor: 'border-green-500' },
    s2: { title: 'S2: Coordinación', subtitle: 'Anti-Oscilación', desc: 'Regulación lateral para evitar conflictos por recursos entre unidades S1.', mechanism: 'Horarios, estándares.', risk: 'Caos operativo.', color: 'text-yellow-600', bg: 'bg-yellow-100', borderColor: 'border-yellow-500' },
    s3: { title: 'S3: Control', subtitle: 'El Ahora', desc: 'Gestión del presente y sinergia. Pacto de recursos con S1.', mechanism: 'Visión sinóptica.', risk: 'Autoritarismo.', color: 'text-red-600', bg: 'bg-red-100', borderColor: 'border-red-500' },
    s3star: { title: '3*: Auditoría', subtitle: 'Monitoreo', desc: 'Baja directo a la operación para verificar veracidad.', mechanism: 'Auditorías sorpresivas.', risk: 'Reportes falsos.', color: 'text-red-500', bg: 'bg-red-50', borderColor: 'border-red-400' },
    s4: { title: 'S4: Inteligencia', subtitle: 'El Futuro', desc: 'Capta el entorno externo y futuro. Estrategia e I+D.', mechanism: 'Modelado de mercado.', risk: 'Tiranía del presente.', color: 'text-blue-600', bg: 'bg-blue-100', borderColor: 'border-blue-500' },
    s5: { title: 'S5: Política', subtitle: 'Identidad', desc: 'Autoridad última. Cierre lógico y equilibrio S3-S4.', mechanism: 'Ethos y Valores.', risk: 'Torre de marfil.', color: 'text-purple-600', bg: 'bg-purple-100', borderColor: 'border-purple-500' },
    algedonic: { title: 'Algedónico', subtitle: 'Alarma', desc: 'Canal de emergencia directo a S5.', mechanism: 'Alertas de crisis.', risk: 'Colapso repentino.', color: 'text-orange-600', bg: 'bg-orange-100', borderColor: 'border-orange-500' }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-4 h-full overflow-hidden">
      {/* Columna Izquierda: Diagrama */}
      <div className="flex-1 flex flex-col min-h-[300px] md:min-h-0 bg-white rounded-xl shadow-inner border border-slate-200 relative overflow-hidden p-2">
         {!activeSystem && (
            <div className="absolute top-4 left-4 bg-blue-50 text-blue-800 text-[10px] px-2 py-1 rounded-full border border-blue-200 animate-pulse z-10">
                💡 Haz clic en el diagrama
            </div>
         )}
        <div className="flex items-center justify-center w-full h-full">
            <svg viewBox="0 0 400 500" className="h-full w-auto max-w-full">
            <line x1="200" y1="50" x2="200" y2="450" stroke="#cbd5e1" strokeWidth="2" />
            <g onClick={() => setActiveSystem('s5')} className="cursor-pointer hover:opacity-80 transition-opacity">
                <rect x="140" y="20" width="120" height="60" rx="8" fill={activeSystem === 's5' ? '#9333ea' : '#e2e8f0'} />
                <text x="200" y="55" textAnchor="middle" fill={activeSystem === 's5' ? 'white' : '#475569'} className="font-bold text-lg">S5</text>
            </g>
            <g onClick={() => setActiveSystem('s4')} className="cursor-pointer hover:opacity-80 transition-opacity">
                <rect x="140" y="100" width="120" height="60" rx="8" fill={activeSystem === 's4' ? '#2563eb' : '#e2e8f0'} />
                <path d="M 260 130 L 320 130 L 340 110" fill="none" stroke="#2563eb" strokeWidth="2" strokeDasharray="4 2" markerEnd="url(#arrow)" />
                <text x="350" y="105" className="text-[10px]" fill="#2563eb">Futuro</text>
                <text x="200" y="135" textAnchor="middle" fill={activeSystem === 's4' ? 'white' : '#475569'} className="font-bold text-lg">S4</text>
            </g>
            <path d="M 180 160 L 180 180" stroke="#64748b" strokeWidth="4" />
            <path d="M 220 160 L 220 180" stroke="#64748b" strokeWidth="4" />
            <g onClick={() => setActiveSystem('s3')} className="cursor-pointer hover:opacity-80 transition-opacity">
                <rect x="140" y="180" width="120" height="80" rx="8" fill={activeSystem === 's3' ? '#dc2626' : '#e2e8f0'} />
                <text x="200" y="225" textAnchor="middle" fill={activeSystem === 's3' ? 'white' : '#475569'} className="font-bold text-lg">S3</text>
            </g>
            <g onClick={() => setActiveSystem('s3star')} className="cursor-pointer hover:opacity-80 transition-opacity">
                <circle cx="280" cy="220" r="15" fill={activeSystem === 's3star' ? '#f87171' : '#f1f5f9'} stroke="#cbd5e1" />
                <text x="280" y="225" textAnchor="middle" className="text-[10px] font-bold">3*</text>
                <line x1="280" y1="235" x2="280" y2="380" stroke="#f87171" strokeDasharray="2 2" />
            </g>
            <g onClick={() => setActiveSystem('s2')} className="cursor-pointer hover:opacity-80 transition-opacity">
                <rect x="60" y="280" width="80" height="120" rx="4" fill={activeSystem === 's2' ? '#ca8a04' : '#fefce8'} stroke="#eab308" />
                <text x="100" y="345" textAnchor="middle" fill="#854d0e" className="font-bold">S2</text>
            </g>
            <g onClick={() => setActiveSystem('s1')} className="cursor-pointer hover:opacity-80 transition-opacity">
                <circle cx="160" cy="350" r="30" fill={activeSystem === 's1' ? '#16a34a' : '#e2e8f0'} stroke="#166534" />
                <circle cx="240" cy="350" r="30" fill={activeSystem === 's1' ? '#16a34a' : '#e2e8f0'} stroke="#166534" />
                <text x="200" y="400" textAnchor="middle" className="font-bold text-slate-600">S1</text>
                <path d="M 160 380 Q 140 420 120 420" fill="none" stroke="#94a3b8" />
                <path d="M 240 380 Q 260 420 280 420" fill="none" stroke="#94a3b8" />
                <text x="100" y="440" className="text-[10px]" fill="#64748b">Entorno</text>
            </g>
            <g onClick={() => setActiveSystem('algedonic')} className="cursor-pointer hover:opacity-80">
                <path d="M 120 350 C 20 350 20 50 140 50" fill="none" stroke={activeSystem === 'algedonic' ? '#ea580c' : '#fdba74'} strokeWidth={activeSystem === 'algedonic' ? 4 : 2} strokeDasharray="5 5" />
                <text x="40" y="200" className="text-[10px] font-bold -rotate-90" fill="#ea580c">ALGEDÓNICO</text>
            </g>
            <defs>
                <marker id="arrow" markerWidth="10" markerHeight="10" refX="0" refY="3" orient="auto" markerUnits="strokeWidth">
                <path d="M0,0 L0,6 L9,3 z" fill="#2563eb" />
                </marker>
            </defs>
            </svg>
        </div>
      </div>

      {/* Columna Derecha: Panel Compacto */}
      <div className="lg:w-2/5 flex flex-col h-1/2 lg:h-full overflow-hidden shrink-0">
        {activeSystem ? (
          <div className={`flex-1 flex flex-col p-4 rounded-xl border shadow-lg transition-all ${systems[activeSystem].bg} ${systems[activeSystem].borderColor} animate-slideIn overflow-y-auto`}>
            <div className="flex justify-between items-center mb-2">
                <h3 className={`text-xl font-bold ${systems[activeSystem].color}`}>{systems[activeSystem].title}</h3>
                <button onClick={() => setActiveSystem(null)} className="p-1 hover:bg-black/10 rounded-full"><X className="w-4 h-4 opacity-50" /></button>
            </div>
            
            <div className="space-y-3 flex-1">
                <div className="bg-white/60 p-3 rounded-lg">
                    <p className="text-slate-800 text-sm">{systems[activeSystem].desc}</p>
                </div>
                <div className="bg-white/60 p-3 rounded-lg border-l-4 border-blue-400">
                    <h4 className="font-bold text-xs text-blue-800 mb-1">Mecanismo</h4>
                    <p className="text-xs text-slate-700">{systems[activeSystem].mechanism}</p>
                </div>
                <div className="bg-white/60 p-3 rounded-lg border-l-4 border-red-400">
                    <h4 className="font-bold text-xs text-red-800 mb-1">Riesgo</h4>
                    <p className="text-xs text-slate-700">{systems[activeSystem].risk}</p>
                </div>
            </div>
            
            <button onClick={() => setActiveSystem(null)} className="mt-4 w-full py-2 bg-white/50 hover:bg-white/80 text-slate-700 font-semibold rounded-lg text-xs flex items-center justify-center gap-2">
                <RefreshCw className="w-3 h-3" /> Volver
            </button>
          </div>
        ) : (
          <div className="flex-1 flex flex-col space-y-3 animate-fadeIn overflow-y-auto">
             <SupportImage 
                src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80" 
                caption="Organismo Organizacional"
                height="h-28"
             />
             <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <p className="text-slate-600 text-sm mb-3">
                    Beer propuso que cualquier sistema capaz de existencia independiente debe poseer una estructura invariable de <strong>cinco subsistemas</strong>.
                </p>
                <div className="space-y-2">
                    <DetailCard title="Recursividad" icon={Layers}>Divisiones = mismas partes que la matriz.</DetailCard>
                    <DetailCard title="Autonomía" icon={GitMerge}>S1 debe ser autónomo para absorber variedad.</DetailCard>
                    <DetailCard title="Homeostasis" icon={Activity}>Equilibrio dinámico S3 (Hacer) vs S4 (Pensar).</DetailCard>
                </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// --- VISTA 3.1: METODOLOGÍA (INTERACTIVA & MAPEO) ---

const MethodologyView = () => {
    const [selectedStep, setSelectedStep] = useState(null);

    const steps = [
        {
            id: 1,
            title: "1. Identificación",
            icon: Search,
            desc: "Definir el sistema en foco. No confundir recursividad.",
            caseTitle: "Contexto Wastell:",
            caseDesc: "El 'Sistema en Foco' era un equipo de desarrollo de software dentro de una organización mayor. El problema era identificar sus límites de autonomía.",
            caseColor: "blue"
        },
        {
            id: 2,
            title: "2. Mapeo S1",
            icon: Layers,
            desc: "Dibujar operaciones y su autonomía real.",
            caseTitle: "Hallazgo Operativo:",
            caseDesc: "Las unidades de desarrollo (S1) tenían responsabilidad técnica, pero carecían de autonomía real debido a la interferencia constante.",
            caseColor: "blue"
        },
        {
            id: 3,
            title: "3. Análisis Canales (S2/S3)",
            icon: Filter,
            desc: "¿Sobrecarga en S3? ¿Falta de S2?",
            caseTitle: "FALLO CRÍTICO (S2/S3):",
            caseDesc: "La falta de estándares de código (S2 débil) obligaba a los gerentes (S3) a intervenir constantemente en disputas menores, sobrecargando el canal vertical.",
            caseColor: "red"
        },
        {
            id: 4,
            title: "4. Adaptabilidad (S4)",
            icon: Activity,
            desc: "¿Existe S4 o es solo una extensión de S3?",
            caseTitle: "CONSECUENCIA (S4 VACÍO):",
            caseDesc: "Como la gerencia estaba atrapada 'apagando fuegos' en el presente (S3), nadie miraba al futuro. El Sistema 4 estaba colapsado, impidiendo la innovación tecnológica.",
            caseColor: "red"
        }
    ];

    const activeStepData = steps.find(s => s.id === selectedStep);

    return (
        <div className="h-full flex flex-col overflow-hidden">
             <SectionTitle subtitle="3.1 Diagnóstico Interactiva">Praxis y Aplicación</SectionTitle>

             <div className="flex flex-col md:flex-row gap-6 h-full min-h-0 overflow-y-auto md:overflow-hidden p-1">
                 
                 {/* Columna Izquierda: Pasos Clickeables */}
                 <div className="md:w-1/2 flex flex-col gap-2 overflow-visible md:overflow-y-auto pr-0 md:pr-2 shrink-0">
                     <SupportImage 
                        src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80" 
                        caption="Metodología de Diagnóstico VSM"
                        height="h-28"
                     />
                     <div className="flex items-center gap-2 mb-2 sticky top-0 bg-slate-50 py-1 z-10">
                        <MousePointerClick className="w-5 h-5 text-blue-600 animate-bounce" />
                        <h3 className="font-bold text-slate-800 text-sm">Selecciona un Paso:</h3>
                     </div>
                     
                     <div className="space-y-3">
                        {steps.map((step) => (
                            <DetailCard 
                                key={step.id}
                                title={step.title} 
                                icon={step.icon}
                                active={selectedStep === step.id}
                                onClick={() => setSelectedStep(step.id === selectedStep ? null : step.id)}
                            >
                                {step.desc}
                            </DetailCard>
                        ))}
                     </div>
                 </div>

                 {/* Columna Derecha: Caso de Estudio Dinámico */}
                 <div className="md:w-1/2 flex flex-col gap-4 overflow-visible md:overflow-y-auto pr-0 md:pr-2 mt-4 md:mt-0">
                    {/* Espaciador superior para bajar el contenido como pidió el usuario */}
                    <div className="hidden md:block h-8"></div> 

                    <div className="flex items-center gap-2 mb-1 sticky top-0 bg-slate-50 py-1 z-10 border-b border-slate-200 pb-2">
                        <AlertTriangle className={`w-5 h-5 ${selectedStep ? 'text-red-600' : 'text-slate-400'}`} />
                        <h3 className="font-bold text-slate-800 text-sm">
                            {selectedStep ? "Evidencia en Caso Wastell" : "Resumen del Caso Wastell & Kawalek"}
                        </h3>
                     </div>

                     <div className={`p-4 rounded-xl border transition-all duration-500 ${selectedStep ? 'bg-white border-blue-200 shadow-lg' : 'bg-slate-100 border-slate-200 border-dashed'}`}>
                         {selectedStep ? (
                             <div className="animate-fadeIn">
                                 <div className={`inline-block px-2 py-1 rounded text-[10px] font-bold uppercase mb-2 ${activeStepData.caseColor === 'red' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
                                     Paso {activeStepData.id}
                                 </div>
                                 <h4 className={`font-bold text-sm mb-2 ${activeStepData.caseColor === 'red' ? 'text-red-700' : 'text-blue-800'}`}>
                                     {activeStepData.caseTitle}
                                 </h4>
                                 <p className="text-xs text-slate-700 leading-relaxed">
                                     {activeStepData.caseDesc}
                                 </p>
                                 {activeStepData.caseColor === 'red' && (
                                     <div className="mt-3 pt-3 border-t border-slate-100">
                                         <div className="flex items-center gap-2 text-green-700 font-bold text-xs">
                                             <CheckCircle className="w-3 h-3" /> Solución VSM:
                                         </div>
                                         <p className="text-[10px] text-slate-600 mt-1">Automatizar la coordinación (S2) para liberar la mente de la gerencia.</p>
                                     </div>
                                 )}
                             </div>
                         ) : (
                             <div className="text-center py-8 text-slate-500">
                                 <Search className="w-8 h-8 mx-auto mb-2 opacity-50" />
                                 <p className="text-xs">Haz clic en los pasos de la izquierda para ver cómo se aplicaron en el caso real de desarrollo de software.</p>
                                 <div className="mt-4 text-[10px] bg-white p-2 rounded border border-slate-200 text-left">
                                     <strong>Resumen:</strong> Estudio de fallos en entrega de proyectos debido a sobrecarga gerencial y falta de estrategia futura.
                                 </div>
                             </div>
                         )}
                     </div>
                 </div>
             </div>
        </div>
    );
};

// --- VISTA 3.2: LEGADO Y FUTURO ---

const PraxisView = () => {
  const [activeTab, setActiveTab] = useState('cybersyn');

  return (
    <div className="h-full flex flex-col overflow-hidden">
      <SectionTitle subtitle="3.2 Cybersyn & 3.4 DAOs">Fronteras Tecnológicas</SectionTitle>
      
      <div className="flex gap-4 mb-4 border-b border-slate-200 pb-1 flex-shrink-0">
        <button onClick={() => setActiveTab('cybersyn')} className={`pb-2 px-3 text-sm font-bold transition-colors ${activeTab === 'cybersyn' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-400'}`}>Cybersyn</button>
        <button onClick={() => setActiveTab('daos')} className={`pb-2 px-3 text-sm font-bold transition-colors ${activeTab === 'daos' ? 'text-purple-600 border-b-2 border-purple-600' : 'text-slate-400'}`}>DAOs</button>
        <button onClick={() => setActiveTab('compare')} className={`pb-2 px-3 text-sm font-bold transition-colors ${activeTab === 'compare' ? 'text-green-600 border-b-2 border-green-600' : 'text-slate-400'}`}>Tabla</button>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 min-h-0">
        {activeTab === 'cybersyn' && (
          <div className="space-y-3 animate-fadeIn">
            <SupportImage 
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80" 
                caption="Opsroom (1973): Diseño Futurista"
                height="h-32 md:h-40"
             />
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                    <Globe className="w-5 h-5 text-blue-600" /> Chile, 1971-1973
                </h3>
                <p className="text-slate-600 text-xs mt-1">La gestión económica en tiempo real antes de Internet.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                 <DetailCard title="Cyberstride" icon={Activity}>Software estadístico. Solo reportaba anomalías.</DetailCard>
                 <DetailCard title="Opsroom" icon={Eye}>Sala de decisiones icónica. Datos simples.</DetailCard>
                 <DetailCard title="Autonomía" icon={GitMerge}>Diseño anti-tiránico. Fábricas tenían control local.</DetailCard>
            </div>
          </div>
        )}

        {activeTab === 'daos' && (
          <div className="space-y-3 animate-fadeIn">
            <SupportImage 
                src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=800&q=80" 
                caption="Descentralización y Blockchain"
                height="h-32 md:h-40"
             />
            <div className="bg-purple-50 p-4 rounded-xl border border-purple-200">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                 <GitMerge className="w-5 h-5 text-purple-600" /> VSM en Blockchain
              </h3>
              <p className="text-slate-600 text-xs mt-1">¿Por qué fallan las DAOs? Análisis cibernético.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="bg-white p-3 rounded border-l-4 border-green-500 shadow-sm">
                 <h4 className="font-bold text-green-700 text-xs mb-1">Fortaleza: S2</h4>
                 <p className="text-[10px] text-slate-600">Smart Contracts = Coordinación perfecta y automática.</p>
              </div>
              <div className="bg-white p-3 rounded border-l-4 border-red-500 shadow-sm">
                 <h4 className="font-bold text-red-700 text-xs mb-1">Debilidad: S5</h4>
                 <p className="text-[10px] text-slate-600">Falta de identidad y cierre estratégico en votaciones masivas.</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'compare' && (
          <div className="overflow-x-auto animate-fadeIn bg-white rounded-xl shadow-lg border border-slate-200 p-2">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-slate-100 text-slate-700">
                  <th className="p-4 font-bold text-sm border-b-2 border-slate-200">Dimensión</th>
                  <th className="p-4 font-bold text-sm border-b-2 border-slate-200 border-l">Gestión Tradicional</th>
                  <th className="p-4 font-bold text-sm text-blue-700 border-b-2 border-blue-200 border-l bg-blue-50/50">Cibernética (VSM)</th>
                </tr>
              </thead>
              <tbody className="text-sm text-slate-600">
                <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-bold">Estructura</td>
                    <td className="p-4 border-l border-slate-200">Árbol jerárquico de autoridad</td>
                    <td className="p-4 bg-blue-50/30 border-l border-blue-100 font-medium text-slate-800">Estructura recursiva de funciones</td>
                </tr>
                <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-bold">Control</td>
                    <td className="p-4 border-l border-slate-200">Mando y control (Orden directa)</td>
                    <td className="p-4 bg-blue-50/30 border-l border-blue-100 font-medium text-slate-800">Regulación de variedad (Homeostasis)</td>
                </tr>
                <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-bold">Autonomía</td>
                    <td className="p-4 border-l border-slate-200">Delegada como privilegio</td>
                    <td className="p-4 bg-blue-50/30 border-l border-blue-100 font-medium text-slate-800">Inherente para absorber variedad</td>
                </tr>
                <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-bold">Información</td>
                    <td className="p-4 border-l border-slate-200">Flujo vertical filtrado (Reportes)</td>
                    <td className="p-4 bg-blue-50/30 border-l border-blue-100 font-medium text-slate-800">Tiempo real y Bucle Algedónico</td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-bold">Futuro</td>
                    <td className="p-4 border-l border-slate-200">Planificación anual estática</td>
                    <td className="p-4 bg-blue-50/30 border-l border-blue-100 font-medium text-slate-800">Adaptación continua (Sistema 4)</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

// --- VISTA FINAL: CONCLUSIÓN ---

const ConclusionView = () => {
    return (
        <div className="h-full flex flex-col justify-center items-center text-center p-4 overflow-y-auto">
            <div className="mb-8 animate-fadeIn shrink-0">
                <div className="bg-blue-100 p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center text-blue-600">
                    <Check className="w-10 h-10" />
                </div>
                <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-2">Conclusión Integral</h2>
                <p className="text-slate-500 text-base md:text-lg">Hacia una transformación cibernética</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl animate-slideUp">
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-md hover:shadow-lg transition transform hover:-translate-y-1">
                    <Lightbulb className="w-8 h-8 text-yellow-500 mx-auto mb-3" />
                    <h3 className="font-bold text-slate-800 mb-2">Relevancia Actual</h3>
                    <p className="text-sm text-slate-600">
                        La distinción entre determinismo y probabilidad es clave para entender el fracaso de modelos rígidos en la volatilidad actual.
                    </p>
                </div>

                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-md hover:shadow-lg transition transform hover:-translate-y-1">
                    <Scale className="w-8 h-8 text-blue-500 mx-auto mb-3" />
                    <h3 className="font-bold text-slate-800 mb-2">Equilibrio Homeostático</h3>
                    <p className="text-sm text-slate-600">
                        La salud organizacional depende del balance entre eficiencia presente (S3) y exploración futura (S4).
                    </p>
                </div>

                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-md hover:shadow-lg transition transform hover:-translate-y-1">
                    <Cpu className="w-8 h-8 text-purple-500 mx-auto mb-3" />
                    <h3 className="font-bold text-slate-800 mb-2">Rol Tecnológico</h3>
                    <p className="text-sm text-slate-600">
                        Las máquinas deben automatizar la coordinación (S2), liberando a los humanos para el propósito, la ética y la estrategia (S5).
                    </p>
                </div>
            </div>
            
            <div className="mt-12 text-slate-400 text-sm shrink-0 pb-4">
                Fin de la presentación.
            </div>
        </div>
    );
};

// --- APP PRINCIPAL ---

const App = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const slides = [
    { 
        id: 'intro', 
        title: 'Introducción', 
        subtitle: 'Inicio',
        component: () => (
      <div className="flex flex-col items-center justify-center h-full text-center space-y-6 animate-fadeIn relative p-4 overflow-y-auto">
        <div className="absolute inset-0 z-0 opacity-5 pointer-events-none overflow-hidden">
             <Network className="w-[800px] h-[800px] absolute -top-20 -right-20 text-blue-900" />
        </div>
        <div className="z-10 bg-white/80 p-8 rounded-2xl backdrop-blur-sm border border-white/50 shadow-xl max-w-4xl w-full">
            <div className="p-4 bg-blue-100 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center shadow-inner">
                <Brain className="w-12 h-12 text-blue-600" />
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-800 mb-2 bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-purple-700 leading-tight">Taxonomía de Beer</h1>
            <h2 className="text-lg md:text-2xl text-slate-500 font-light">Arquitectura de la Viabilidad</h2>
            
            {/* SECCIÓN EXPOSITORES */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 w-full text-left">
                <div className="bg-gradient-to-br from-white to-blue-50 p-4 rounded-lg border border-blue-100 shadow-sm flex flex-col items-center text-center">
                    <span className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-1">Ponencia I</span>
                    <span className="text-slate-800 font-bold">Nicole Alvia</span>
                    <span className="text-slate-500 text-xs">Fundamentos</span>
                </div>
                <div className="bg-gradient-to-br from-white to-green-50 p-4 rounded-lg border border-green-100 shadow-sm flex flex-col items-center text-center transform md:scale-105 z-10 ring-2 ring-green-100 my-2 md:my-0">
                    <span className="text-xs font-bold text-green-500 uppercase tracking-widest mb-1">Ponencia II</span>
                    <span className="text-slate-800 font-bold text-lg">Luis Rodriguez</span>
                    <span className="text-slate-500 text-xs">Anatomía VSM</span>
                </div>
                <div className="bg-gradient-to-br from-white to-purple-50 p-4 rounded-lg border border-purple-100 shadow-sm flex flex-col items-center text-center">
                    <span className="text-xs font-bold text-purple-400 uppercase tracking-widest mb-1">Ponencia III</span>
                    <span className="text-slate-800 font-bold">Jeanpierre Valencia</span>
                    <span className="text-slate-500 text-xs">Praxis & Futuro</span>
                </div>
            </div>
            
            <button onClick={() => setCurrentSlide(1)} className="mt-8 px-8 py-3 bg-slate-800 text-white rounded-full font-bold hover:bg-slate-700 hover:shadow-lg transition flex items-center gap-2 mx-auto">
            Iniciar <ArrowRight className="w-5 h-5" />
            </button>
        </div>
      </div>
    )},
    { id: 'ponencia1a', title: 'I.A Fundamentos', subtitle: 'Matriz Taxonómica', component: MatrixView },
    { id: 'ponencia1b', title: 'I.B Variedad', subtitle: 'Ley de Ashby', component: VarietyEngineeringView },
    { id: 'ponencia2', title: 'II. Anatomía VSM', subtitle: 'Modelo del Sistema Viable', component: VSMView },
    { id: 'ponencia3a', title: 'III.A Praxis', subtitle: 'Diagnóstico & Casos', component: MethodologyView },
    { id: 'ponencia3b', title: 'III.B Fronteras', subtitle: 'Cybersyn & DAOs', component: PraxisView },
    { id: 'conclusion', title: 'Conclusión', subtitle: 'Síntesis Final', component: ConclusionView },
  ];

  const CurrentComponent = slides[currentSlide].component;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans overflow-hidden flex selection:bg-blue-200">
      <aside className={`fixed z-30 md:static inset-y-0 left-0 w-64 bg-slate-900 text-white transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 transition-transform duration-300 shadow-xl flex flex-col`}>
        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-950">
          <div className="flex items-center gap-2">
             <Brain className="w-6 h-6 text-blue-400" />
             <h1 className="font-bold text-lg tracking-wider">CIBERNÉTICA</h1>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="md:hidden"><X /></button>
        </div>
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              onClick={() => { setCurrentSlide(index); setSidebarOpen(false); }}
              className={`w-full text-left px-4 py-3 rounded-lg transition-all flex items-center gap-3 ${
                currentSlide === index ? 'bg-blue-600 text-white font-semibold shadow-lg translate-x-1' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <span className={`text-xs font-mono px-1.5 py-0.5 rounded ${currentSlide === index ? 'bg-blue-500 text-white' : 'bg-slate-800 text-slate-500'}`}>{index === slides.length - 1 ? 'End' : `0${index}`}</span>
              <span className="truncate text-sm">{slide.title}</span>
            </button>
          ))}
        </nav>
        <div className="p-6 border-t border-slate-800 bg-slate-950">
          <div className="text-xs text-slate-500 mb-2">REFERENCIA</div>
          <div className="text-xs text-slate-400 font-medium">Stafford Beer</div>
          <div className="text-[10px] text-slate-600">The Heart of Enterprise (1979)</div>
        </div>
      </aside>

      {/* Overlay para móvil cuando el menú está abierto */}
      {sidebarOpen && (
        <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-black/50 z-20 md:hidden"></div>
      )}

      <main className="flex-1 flex flex-col h-screen overflow-hidden relative shadow-2xl w-full">
        <div className="md:hidden p-4 bg-white shadow-sm flex items-center justify-between z-10 shrink-0">
          <button onClick={() => setSidebarOpen(true)} className="text-slate-600"><Menu /></button>
          <span className="font-bold text-slate-700">VSM Explorer</span>
          <div className="w-6"></div> {/* Spacer */}
        </div>

        <div className="flex-1 p-3 md:p-6 overflow-hidden bg-slate-50/50 flex flex-col">
          <div className="max-w-7xl mx-auto w-full h-full flex flex-col">
            {currentSlide > 0 && (
              <header className="mb-2 md:mb-4 flex flex-col md:flex-row md:items-end justify-between border-b border-slate-200 pb-2 animate-slideDown flex-shrink-0">
                <div>
                  <h2 className="text-xl md:text-2xl font-bold text-slate-800">{slides[currentSlide].title}</h2>
                  <p className="text-blue-600 font-medium text-xs md:text-sm">{slides[currentSlide].subtitle}</p>
                </div>
                <div className="text-slate-400 text-xs mt-1 md:mt-0 font-mono bg-white px-2 py-0.5 md:px-3 md:py-1 rounded border border-slate-100 shadow-sm self-start md:self-auto">
                  {currentSlide} / {slides.length - 1}
                </div>
              </header>
            )}
            
            <div className="flex-1 min-h-0 relative">
              <CurrentComponent />
            </div>
          </div>
        </div>

        <div className="bg-white border-t border-slate-200 p-3 flex justify-between items-center px-4 md:px-8 z-10 flex-shrink-0">
          <button 
            disabled={currentSlide === 0}
            onClick={() => setCurrentSlide(c => Math.max(0, c - 1))}
            className="px-3 py-2 md:px-4 text-slate-600 hover:text-blue-600 disabled:opacity-30 font-medium transition text-xs md:text-sm"
          >
            &larr; Anterior
          </button>
          
          <div className="hidden md:flex gap-1">
            {slides.map((_, idx) => (
              <button key={idx} onClick={() => setCurrentSlide(idx)} title={slides[idx].title} className={`h-1 rounded-full transition-all ${currentSlide === idx ? 'bg-blue-600 w-6' : 'bg-slate-200 w-2 hover:bg-blue-300'}`} />
            ))}
          </div>

          <button 
            disabled={currentSlide === slides.length - 1}
            onClick={() => setCurrentSlide(c => Math.min(slides.length - 1, c + 1))}
            className="px-4 py-2 md:px-5 bg-slate-800 text-white rounded-lg hover:bg-slate-700 disabled:opacity-50 transition shadow-lg flex items-center gap-2 text-xs md:text-sm"
          >
            Siguiente &rarr;
          </button>
        </div>
      </main>
    </div>
  );
};

export default App;
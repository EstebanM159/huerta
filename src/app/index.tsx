import {
  ArrowLeft,
  Bell,
  ChevronRight,
  Play,
  Plus,
  Search,
  Trash2,
  Volume2,
} from "lucide-react";
import { useState } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

type Screen =
  | "home"
  | "notifications"
  | "manual"
  | "manual-desvios"
  | "manual-introduccion"
  | "manual-familias-m"
  | "manual-reportes"
  | "manual-modulos"
  | "manual-siembras"
  | "tutoriales"
  | "tutorial-siembra"
  | "tutorial-familias"
  | "tutorial-cosecha"
  | "familia-info"
  | "cultivo-detalle"
  | "siembras-aceptadas"
  | "seleccionar-modulo"
  | "seleccionar-cultivos"
  | "siembras-pendientes-screen"
  | "confirmar-siembra";

// ─── Data ────────────────────────────────────────────────────────────────────

const CULTIVOS = [
  {
    id: "ajo",
    nombre: "Ajo",
    emoji: "🧄",
    bg: "#fef9c3",
    resumen: "Bulbo de propiedades med...",
    descripcion:
      "Planta bulbosa perenne con múltiples propiedades medicinales y culinarias. Contiene aliicina, compuestos antibacterianos y antifúngicos.",
    guia: [
      "Plantar los dientes directamente en la tierra a 5 cm de profundidad.",
      "Requiere suelo bien drenado y pH neutro.",
      "Regar moderadamente, evitar encharcamiento.",
      "Cosecha cuando las hojas amarillean (aprox. 8 meses).",
    ],
  },
  {
    id: "cebolla",
    nombre: "Cebolla",
    emoji: "🧅",
    bg: "#fef3c7",
    resumen: "Hortaliza versátil y con multi...",
    descripcion:
      "Hortaliza versátil con múltiples usos (culinarios y medicinales) y variedades. Contiene diferentes antioxidantes, prebióticos y compuestos antibacterianos y antiinflamatorios. Sus principales minerales son el Potasio y Ácido Fólico, importantes para el sistema nervioso y muscular.",
    guia: [
      "Cebolla Blanca: Ideal para guisos y salsas.",
      "Cebolla Amarilla: Sabor suave, ideal para caramelizar.",
      "Cebolla Morada: Sabor intenso, ideal para ensaladas y encurtidos.",
      "Cebolla de Verdeo: Se usa especialmente por sus hojas verdes, ideal en sopas, ensaladas y salteados.",
    ],
  },
  {
    id: "puerro",
    nombre: "Puerro",
    emoji: "🌿",
    bg: "#dcfce7",
    resumen: "Verdura de tallo largo y clim...",
    descripcion:
      "Verdura de tallo largo que tolera climas fríos. Es rica en vitaminas K y C, fibra y folatos. De sabor más suave que la cebolla.",
    guia: [
      "Plantar en surcos profundos para blanquear el tallo.",
      "Requiere riego regular y constante.",
      "Trasplantar cuando alcance 15 cm de altura.",
      "Cosechar antes de que florezca para mejor sabor.",
    ],
  },
];

const MODULOS = [
  { id: 4, cultivos: ["Vacío"], disponible: true },
  { id: 1, cultivos: ["Puerro", "Ajo"], disponible: false },
  { id: 3, cultivos: ["Vacío"], disponible: true },
  { id: 6, cultivos: ["Vacío"], disponible: true },
  { id: 2, cultivos: ["Cebolla"], disponible: false },
  { id: 7, cultivos: ["Vacío"], disponible: true },
  { id: 5, cultivos: ["Puerro"], disponible: false },
  { id: 8, cultivos: ["Vacío"], disponible: true },
];

const SIEMBRAS_ACEPTADAS = [
  {
    id: "lilaceas",
    nombre: "Liláceas",
    emoji: "🧄",
    bg: "#ede9fe",
    info: "Desde Marzo 2026 hasta Junio 2026",
    estado: "Ver modulo",
  },
  {
    id: "tuberculos",
    nombre: "Tubérculos",
    emoji: "🥔",
    bg: "#fef3c7",
    info: "Desde Abril 2026 hasta Agosto 2026",
    estado: "Ver modulo",
  },
  {
    id: "leguminosas",
    nombre: "Leguminosas",
    emoji: "🫘",
    bg: "#dcfce7",
    info: "Desde Mayo 2026 hasta Septiembre 2026",
    estado: "Ver modulo",
  },
];

const SIEMBRAS_PENDIENTES = [
  {
    id: "lilaceas",
    nombre: "Liláceas",
    emoji: "🧄",
    bg: "#ede9fe",
    info: "Módulo 3 · Desde Marzo 2026",
  },
  {
    id: "cucurbitaceas",
    nombre: "Cucurbitáceas",
    emoji: "🥒",
    bg: "#dcfce7",
    info: "Módulo 6 · Desde Abril 2026",
  },
  {
    id: "cruciferas",
    nombre: "Crucíferas",
    emoji: "🥦",
    bg: "#f0fdf4",
    info: "Módulo 4 · Desde Mayo 2026",
  },
];

const MAYO_2026 = [
  [null, null, null, null, null, 1, 2],
  [3, 4, 5, 6, 7, 8, 9],
  [10, 11, 12, 13, 14, 15, 16],
  [17, 18, 19, 20, 21, 22, 23],
  [24, 25, 26, 27, 28, 29, 30],
  [31, null, null, null, null, null, null],
];

const NAV_ITEMS = [
  { id: "siembras-pendientes", label: "Confirmar siembras" },
  { id: "siembras-aceptadas", label: "Siembras aceptadas" },
  { id: "reportes", label: "Reportes" },
  { id: "gestion-familias", label: "Gestión de Familias" },
  { id: "manual", label: "Manual" },
  { id: "tutoriales", label: "Tutoriales" },
];

const MANUAL_ITEMS = [
  {
    id: "manual-introduccion" as Screen,
    label: "Introducción",
  },
  {
    id: "manual-familias-m" as Screen,
    label: "Carga de nuevas familias",
  },
  {
    id: "manual-reportes" as Screen,
    label: "Generación de reportes",
  },
  { id: "manual-modulos" as Screen, label: "Módulos" },
  { id: "manual-siembras" as Screen, label: "Siembras" },
  { id: "manual-desvios" as Screen, label: "Desvíos" },
];

const TUTORIAL_ITEMS = [
  {
    id: "tutorial-siembra" as Screen,
    label: "Comenzar nueva siembra",
  },
  {
    id: "tutorial-familias" as Screen,
    label: "Gestión de familias",
  },
  { id: "tutorial-cosecha" as Screen, label: "Cosecha" },
];

// ─── Small helpers ────────────────────────────────────────────────────────────

function ScreenHeader({
  title,
  onBack,
}: {
  title: string;
  onBack: () => void;
  onClose?: () => void;
}) {
  return (
    <div className="flex items-center gap-3 pb-3 mb-3 border-b border-gray-200">
      <button
        onClick={onBack}
        className="text-gray-500 hover:text-gray-700 transition-colors p-1 flex-shrink-0"
      >
        <ArrowLeft size={17} />
      </button>
      <span className="font-semibold text-gray-800 text-sm">{title}</span>
    </div>
  );
}

function BtnPrimary({
  label,
  onClick,
}: {
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex-1 py-2 text-xs font-semibold text-white bg-purple-700 rounded-lg hover:bg-purple-800 transition-colors"
    >
      {label}
    </button>
  );
}

function BtnOutline({
  label,
  onClick,
  danger,
}: {
  label: string;
  onClick: () => void;
  danger?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 py-2 text-xs font-semibold rounded-lg border transition-colors ${
        danger
          ? "border-red-400 text-red-500 hover:bg-red-50"
          : "border-purple-500 text-purple-700 hover:bg-purple-50"
      }`}
    >
      {label}
    </button>
  );
}

function PlantThumb({
  emoji,
  bg,
  size = 40,
}: {
  emoji: string;
  bg: string;
  size?: number;
}) {
  return (
    <div
      className="rounded-lg flex items-center justify-center flex-shrink-0 text-lg"
      style={{ width: size, height: size, background: bg }}
    >
      {emoji}
    </div>
  );
}

// ─── Screens ─────────────────────────────────────────────────────────────────

function HomeScreen({
  activeNav,
  onNavSelect,
  onBell,
}: {
  activeNav: string;
  onNavSelect: (id: string) => void;
  onBell: () => void;
}) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-5 pt-5 pb-3">
        <span className="text-[10px] text-gray-400 font-medium tracking-wide">
          Huerta urbana
        </span>
        <button onClick={onBell} className="relative">
          <Bell size={19} className="text-gray-500" />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[8px] rounded-full w-3.5 h-3.5 flex items-center justify-center font-bold">
            3
          </span>
        </button>
      </div>
      <div className="px-5 mb-4">
        <h1
          className="text-2xl font-extrabold leading-tight"
          style={{ fontFamily: "Nunito, sans-serif" }}
        >
          <span className="text-purple-700">Huerta</span>{" "}
          <span className="text-amber-500">urbana</span>
        </h1>
      </div>
      <div className="w-full h-px bg-gray-200 mb-1" />
      <nav className="flex flex-col flex-1 px-0">
        {NAV_ITEMS.map((item) => {
          const isActive = activeNav === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavSelect(item.id)}
              className={`flex items-center text-left px-5 py-3.5 text-sm transition-colors relative ${
                isActive
                  ? "text-gray-900 font-semibold bg-amber-50"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              {isActive && (
                <span className="absolute left-0 top-0 bottom-0 w-1 bg-amber-400 rounded-r-full" />
              )}
              {item.label}
            </button>
          );
        })}
      </nav>
      <div className="w-full h-px bg-gray-200 my-2" />
      <div className="px-5 pb-6">
        <button className="text-sm text-red-500 hover:text-red-700 font-medium transition-colors">
          Cerrar Sesión
        </button>
      </div>
    </div>
  );
}

// S1 - Notificación
function NotificationsScreen({
  onVerFamilia,
  onAceptar,
  onClose,
}: {
  onVerFamilia: () => void;
  onAceptar: () => void;
  onClose: () => void;
}) {
  return (
    <div className="flex flex-col h-full p-5">
      <div className="flex items-center gap-3 mb-4">
        <button
          onClick={onClose}
          className="text-gray-500 hover:text-gray-700 transition-colors p-1"
        >
          <ArrowLeft size={17} />
        </button>
        <h2 className="text-sm font-semibold text-gray-800">Notificaciones</h2>
      </div>

      {/* Notification card */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 mb-3">
        <p className="text-sm font-bold text-gray-900 mb-1">
          ¡Comenzó la temporada de siembra!
        </p>
        <p className="text-xs text-gray-600 mb-1 leading-relaxed">
          Es temporada de Liláceas. Elijamos algunos cultivos para siembras.
        </p>
        <p className="text-[10px] text-gray-400 mb-4">
          desde Marzo de 2026 hasta Junio de 2026
        </p>
        <div className="flex gap-2">
          <button
            onClick={onClose}
            className="flex-1 py-1.5 text-[11px] font-semibold rounded-lg border border-red-400 text-red-500 hover:bg-red-50 transition-colors"
          >
            Rechazar
          </button>
          <button
            onClick={onVerFamilia}
            className="flex-1 py-1.5 text-[11px] font-semibold rounded-lg border border-purple-500 text-purple-700 hover:bg-purple-50 transition-colors"
          >
            Ver familia
          </button>
          <button
            onClick={onAceptar}
            className="flex-1 py-1.5 text-[11px] font-semibold rounded-lg bg-purple-700 text-white hover:bg-purple-800 transition-colors"
          >
            Aceptar
          </button>
        </div>
      </div>

      <p className="text-[10px] text-gray-400 text-center mt-2">
        No hay más notificaciones
      </p>
    </div>
  );
}

// S2 - Información Familia
function FamiliaInfoScreen({
  onVerCultivo,
  onAceptar,
  onBack,
}: {
  onVerCultivo: (cultivoId: string) => void;
  onAceptar: () => void;
  onBack: () => void;
}) {
  return (
    <div className="flex flex-col h-full overflow-y-auto">
      <div className="p-5 pb-2">
        <div className="flex items-center justify-between mb-1">
          <button
            onClick={onBack}
            className="text-gray-500 hover:text-gray-700 p-1"
          >
            <ArrowLeft size={17} />
          </button>
        </div>

        <h2 className="text-xl font-bold text-gray-900 leading-tight">
          Liláceas
        </h2>
        <p className="text-[10px] text-gray-400 mb-3">
          desde Marzo de 2026 hasta Junio de 2026
        </p>

        <p className="text-xs text-gray-600 leading-relaxed mb-4">
          Agregar a la huerta una nueva familia de cultivos. La familia{" "}
          <span className="font-semibold">Liláceas</span> está compuesta por las
          plantas que siguen la misma temporada de siembra, y comparten
          condiciones: meteorológicas y de suelo.
        </p>

        {/* Sensor grid */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {[
            {
              icon: "🌡️",
              label: "Temperatura",
              val: "10–25°C",
            },
            { icon: "💧", label: "Humedad", val: "60–70%" },
            { icon: "☀️", label: "Luz", val: "6–8 hs" },
          ].map((s) => (
            <div
              key={s.label}
              className="bg-gray-50 rounded-xl p-2 text-center border border-gray-100"
            >
              <div className="text-lg mb-0.5">{s.icon}</div>
              <p className="text-[8px] text-gray-400 font-medium">{s.label}</p>
              <p className="text-[10px] font-bold text-gray-700">{s.val}</p>
            </div>
          ))}
        </div>

        <p className="text-xs font-semibold text-gray-700 mb-2">
          Lista de cultivos
        </p>
      </div>

      {/* Cultivos */}
      <div className="flex flex-col gap-1 px-5 pb-2">
        {CULTIVOS.map((c) => (
          <div
            key={c.id}
            className="flex items-center gap-3 py-2 border-b border-gray-100"
          >
            <PlantThumb emoji={c.emoji} bg={c.bg} size={36} />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-gray-800">{c.nombre}</p>
              <p className="text-[10px] text-gray-500 truncate">{c.resumen}</p>
            </div>
            <button
              onClick={() => onVerCultivo(c.id)}
              className="text-[10px] font-semibold text-purple-700 hover:text-purple-900 whitespace-nowrap flex items-center gap-0.5"
            >
              Ver <Plus size={9} strokeWidth={3} />
            </button>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="p-5 pt-3 flex flex-col gap-2 mt-auto">
        <div className="flex gap-2">
          <BtnOutline label="Rechazar" onClick={onBack} danger />
          <BtnPrimary label="Aceptar siembra" onClick={onAceptar} />
        </div>
        <button
          onClick={onBack}
          className="text-xs text-gray-500 hover:text-gray-700 py-1"
        >
          Volver
        </button>
      </div>
    </div>
  );
}

// S2.1 - Detalle Cultivo
function DetaleCultivoScreen({
  cultivoId,
  onBack,
}: {
  cultivoId: string;
  onBack: () => void;
}) {
  const c = CULTIVOS.find((x) => x.id === cultivoId) ?? CULTIVOS[1];
  return (
    <div className="flex flex-col h-full overflow-y-auto">
      <div className="p-5 pb-0">
        <button
          onClick={onBack}
          className="text-gray-500 hover:text-gray-700 p-1 mb-2"
        >
          <ArrowLeft size={17} />
        </button>
        <h2 className="text-xl font-bold text-gray-900 mb-3">{c.nombre}</h2>
        {/* Plant image mock */}
        <div
          className="w-full rounded-xl flex items-center justify-center mb-4"
          style={{
            height: 100,
            background: c.bg,
            fontSize: 48,
          }}
        >
          {c.emoji}
        </div>
        <p className="text-xs font-semibold text-gray-700 mb-1">Descripción</p>
        <p className="text-xs text-gray-600 leading-relaxed mb-4">
          {c.descripcion}
        </p>
        <p className="text-xs font-semibold text-gray-700 mb-2">Guía</p>
        <ul className="flex flex-col gap-1.5 mb-6">
          {c.guia.map((g, i) => (
            <li key={i} className="flex gap-2 text-xs text-gray-600">
              <span className="text-purple-400 flex-shrink-0">•</span>
              {g}
            </li>
          ))}
        </ul>
      </div>
      <div className="px-5 pb-5 mt-auto">
        <button
          onClick={onBack}
          className="w-full py-2 text-xs font-semibold rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50 transition-colors"
        >
          Volver
        </button>
      </div>
    </div>
  );
}

// S3 - Siembras aceptadas
function SiembrasAceptadasScreen({
  onSolicitud,
  onBack,
}: {
  onSolicitud: (id: string) => void;
  onBack: () => void;
}) {
  return (
    <div className="flex flex-col h-full p-5">
      <div className="flex items-center gap-3 mb-4">
        <button
          onClick={onBack}
          className="text-gray-500 hover:text-gray-700 transition-colors p-1"
        >
          <ArrowLeft size={17} />
        </button>
        <h2 className="text-base font-bold text-gray-900">
          Siembras aceptadas
        </h2>
      </div>
      <div className="flex flex-col gap-3 flex-1">
        {SIEMBRAS_ACEPTADAS.map((s) => (
          <div
            key={s.id}
            className="flex items-center gap-3 bg-white rounded-xl border border-gray-100 shadow-sm p-3"
          >
            <PlantThumb emoji={s.emoji} bg={s.bg} size={44} />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-800">{s.nombre}</p>
              <p className="text-[10px] text-gray-500 leading-tight">
                {s.info}
              </p>
            </div>
            <button
              onClick={() => onSolicitud(s.id)}
              className="text-[10px] font-semibold text-purple-700 border border-purple-300 rounded-full px-2.5 py-1 hover:bg-purple-50 transition-colors whitespace-nowrap"
            >
              {s.estado}
            </button>
          </div>
        ))}
      </div>
      <button
        onClick={onBack}
        className="text-xs text-gray-500 hover:text-gray-700 py-2 mt-3"
      >
        Volver
      </button>
    </div>
  );
}

// S4 - Seleccionar Módulo
function SeleccionarModuloScreen({
  onBack,
  onGuardar,
  configuredModulos,
}: {
  onBack: () => void;
  onGuardar: (moduloId: number) => void;
  configuredModulos: Map<number, string[]>;
}) {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="flex flex-col h-full p-5">
      {/* Header card */}
      <div className="flex items-center gap-3 mb-4 bg-purple-50 rounded-xl p-3 border border-purple-100">
        <div className="w-10 h-10 rounded-lg bg-purple-200 flex items-center justify-center text-xl flex-shrink-0">
          🧄
        </div>
        <div>
          <p className="text-sm font-bold text-gray-900">Familia Liláceas</p>
          <p className="text-[10px] text-gray-500">
            desde Marzo de 2026 hasta Junio de 2026
          </p>
        </div>
      </div>

      <p className="text-xs font-semibold text-gray-800 mb-0.5">
        Módulos disponibles
      </p>
      <p className="text-[10px] text-gray-500 mb-3 leading-relaxed">
        Seleccione un módulo para elegir los cultivos que se plantarán en él
      </p>

      <div className="grid grid-cols-2 gap-2 flex-1 content-start">
        {MODULOS.map((mod) => {
          const isSelected = selected === mod.id;
          const configuredCultivos = configuredModulos.get(mod.id);
          const isConfigured = !!configuredCultivos;

          return (
            <button
              key={mod.id}
              onClick={() => mod.disponible && setSelected(mod.id)}
              disabled={!mod.disponible && !isConfigured}
              className={`rounded-xl border p-2.5 text-left transition-all ${
                isConfigured
                  ? "bg-green-50 border-green-400"
                  : !mod.disponible
                    ? "bg-gray-100 border-gray-200 opacity-60 cursor-not-allowed"
                    : isSelected
                      ? "bg-purple-100 border-purple-400"
                      : "bg-white border-gray-200 hover:border-purple-300"
              }`}
            >
              <div
                className={`w-full h-10 rounded-lg mb-1.5 flex items-center justify-center text-base ${
                  isConfigured ? "bg-green-100" : "bg-gray-200"
                }`}
              >
                {isConfigured ? "✅" : mod.disponible ? "🌱" : "🌿"}
              </div>
              <p
                className={`text-[10px] font-semibold ${isConfigured ? "text-green-700" : "text-gray-700"}`}
              >
                Módulo {mod.id}
              </p>
              <p className="text-[9px] text-gray-400 truncate">
                {isConfigured
                  ? configuredCultivos.join(", ")
                  : mod.cultivos.join(", ")}
              </p>
            </button>
          );
        })}
      </div>

      <div className="flex gap-2 mt-4">
        <BtnOutline label="Cancelar" onClick={onBack} />
        <BtnPrimary
          label="Guardar"
          onClick={() => selected !== null && onGuardar(selected)}
        />
      </div>
    </div>
  );
}

const TODOS_CULTIVOS = [
  { id: "ajo", nombre: "Ajo", emoji: "🧄", bg: "#fef9c3" },
  {
    id: "cebolla",
    nombre: "Cebolla",
    emoji: "🧅",
    bg: "#fef3c7",
  },
  {
    id: "puerro",
    nombre: "Puerro",
    emoji: "🌿",
    bg: "#dcfce7",
  },
  {
    id: "verdeo",
    nombre: "Verdeo",
    emoji: "🌱",
    bg: "#f0fdf4",
  },
  {
    id: "chalota",
    nombre: "Chalota",
    emoji: "🧅",
    bg: "#fce7f3",
  },
];

// S4.1 - Seleccionar Cultivos para un módulo
function SeleccionarCultivosScreen({
  moduloId,
  onBack,
  onSave,
}: {
  moduloId: number;
  onBack: () => void;
  onSave: (cultivos: string[]) => void;
}) {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [saved, setSaved] = useState(false);

  const toggle = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleGuardar = () => {
    const nombres = TODOS_CULTIVOS.filter((c) => selected.has(c.id)).map(
      (c) => c.nombre,
    );
    onSave(nombres);
    setSaved(true);
  };

  if (saved) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center gap-4">
        <div className="text-5xl">✅</div>
        <p className="text-sm font-bold text-gray-900">
          Módulo seleccionado con éxito
        </p>
        <p className="text-xs text-gray-500 leading-relaxed">
          Los cultivos elegidos fueron asignados al Módulo {moduloId}.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full p-5">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={onBack}
          className="text-gray-500 hover:text-gray-700 p-1"
        >
          <ArrowLeft size={17} />
        </button>
        <p className="text-xs font-bold text-gray-800 text-center flex-1 px-2">
          Cultivos para Módulo {moduloId} (Liláceas)
        </p>
        <div className="w-7" />
      </div>

      <div className="grid grid-cols-2 gap-2 flex-1 content-start">
        {TODOS_CULTIVOS.map((c) => {
          const isAdded = selected.has(c.id);
          return (
            <div
              key={c.id}
              className={`rounded-xl border p-2 flex items-center gap-2 transition-colors ${
                isAdded
                  ? "bg-green-50 border-green-300"
                  : "bg-white border-gray-200"
              }`}
            >
              <PlantThumb emoji={c.emoji} bg={c.bg} size={32} />
              <p className="text-[10px] font-semibold text-gray-700 flex-1 truncate">
                {c.nombre}
              </p>
              <button
                onClick={() => toggle(c.id)}
                className={`flex-shrink-0 transition-colors ${
                  isAdded
                    ? "text-red-400 hover:text-red-600"
                    : "text-green-500 hover:text-green-700"
                }`}
              >
                {isAdded ? (
                  <Trash2 size={13} />
                ) : (
                  <Plus size={14} strokeWidth={2.5} />
                )}
              </button>
            </div>
          );
        })}
      </div>

      <div className="flex gap-2 mt-4">
        <BtnOutline label="Cancelar" onClick={onBack} />
        <BtnPrimary label="Guardar" onClick={handleGuardar} />
      </div>
    </div>
  );
}

// S5 - Siembras pendientes
function SiembrasPendientesScreen({
  onSiembraSelect,
  onBack,
}: {
  onSiembraSelect: (id: string) => void;
  onBack: () => void;
}) {
  return (
    <div className="flex flex-col h-full p-5">
      <div className="flex items-center gap-3 mb-1">
        <button
          onClick={onBack}
          className="text-gray-500 hover:text-gray-700 transition-colors p-1"
        >
          <ArrowLeft size={17} />
        </button>
        <h2 className="text-base font-bold text-gray-900">
          Confirmar siembras
        </h2>
      </div>
      <p className="text-[10px] text-gray-500 mb-4 leading-relaxed">
        Seleccione una siembra para ir a confirmar su sembrado
      </p>

      <div className="flex flex-col gap-2 flex-1">
        {SIEMBRAS_PENDIENTES.map((s) => (
          <button
            key={s.id}
            onClick={() => onSiembraSelect(s.id)}
            className="flex items-center gap-3 bg-white rounded-xl border border-gray-100 shadow-sm p-3 text-left hover:border-purple-200 transition-colors w-full"
          >
            <PlantThumb emoji={s.emoji} bg={s.bg} size={40} />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-800">{s.nombre}</p>
              <p className="text-[10px] text-gray-500">{s.info}</p>
            </div>
            <ChevronRight size={14} className="text-gray-400 flex-shrink-0" />
          </button>
        ))}
      </div>

      <button
        onClick={onBack}
        className="text-xs text-gray-500 hover:text-gray-700 py-2 mt-3"
      >
        Volver
      </button>
    </div>
  );
}

// S6 - Confirmar siembra
function ConfirmarSiembraScreen({
  onConfirmar,
  onBack,
}: {
  onConfirmar: () => void;
  onBack: () => void;
}) {
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const days = ["L", "M", "X", "J", "V", "S", "D"];

  return (
    <div className="flex flex-col h-full overflow-y-auto p-5">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={onBack}
          className="text-gray-500 hover:text-gray-700 p-1"
        >
          <ArrowLeft size={17} />
        </button>
        <p className="text-sm font-bold text-gray-800">Confirmar sembrado</p>
        <div className="w-7" />
      </div>

      {/* Plant summary */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-16 h-16 rounded-xl bg-purple-100 flex items-center justify-center text-3xl flex-shrink-0">
          🧄
        </div>
        <div>
          <p className="text-sm font-bold text-gray-900">Liláceas</p>
          <p className="text-[10px] text-gray-500">
            Seco, Marrón, textura rugosa
          </p>
        </div>
      </div>

      <p className="text-xs font-semibold text-gray-700 mb-3">
        Fecha de siembra
      </p>

      {/* Calendar */}
      <div className="bg-red-100 rounded-xl overflow-hidden border border-red-200 mb-5">
        <div className="bg-red-400 text-white text-center py-2">
          <p className="text-xs font-bold">Mayo 2026</p>
        </div>
        <div className="p-3">
          <div className="grid grid-cols-7 mb-1">
            {days.map((d) => (
              <div
                key={d}
                className="text-center text-[9px] font-semibold text-red-500"
              >
                {d}
              </div>
            ))}
          </div>
          {MAYO_2026.map((week, wi) => (
            <div key={wi} className="grid grid-cols-7">
              {week.map((day, di) => (
                <button
                  key={di}
                  disabled={!day}
                  onClick={() => day && setSelectedDay(day)}
                  className={`text-center text-[10px] py-1 rounded-full mx-0.5 my-0.5 transition-colors ${
                    !day
                      ? "invisible"
                      : selectedDay === day
                        ? "bg-red-500 text-white font-bold"
                        : "text-red-700 hover:bg-red-200"
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-2">
        <BtnOutline label="Cancelar" onClick={onBack} />
        <BtnPrimary label="Confirmar" onClick={onConfirmar} />
      </div>
    </div>
  );
}

// S - Manual
function ManualScreen({
  onSelect,
  onClose,
}: {
  onSelect: (s: Screen) => void;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const filtered = MANUAL_ITEMS.filter((i) =>
    i.label.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <div className="flex flex-col h-full p-5">
      <ScreenHeader title="Manual" onBack={onClose} onClose={onClose} />
      <div className="relative mb-4">
        <Search
          size={12}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          type="text"
          placeholder="Buscar"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full pl-8 pr-3 py-1.5 text-xs border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-purple-300"
        />
      </div>
      <ul className="flex flex-col gap-0.5 flex-1">
        {filtered.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => onSelect(item.id)}
              className="w-full text-left text-xs py-2 px-1 text-gray-800 hover:text-purple-700 hover:bg-purple-50 rounded-md transition-colors flex items-start gap-2"
            >
              <span className="mt-0.5 text-gray-400">•</span>
              {item.label}
            </button>
          </li>
        ))}
      </ul>
      <button
        onClick={onClose}
        className="text-xs text-gray-500 hover:text-gray-700 py-2 mt-3"
      >
        Volver
      </button>
    </div>
  );
}

function ManualDetailScreen({
  title,
  children,
  onBack,
  onClose,
}: {
  title: string;
  children: React.ReactNode;
  onBack: () => void;
  onClose: () => void;
}) {
  return (
    <div className="flex flex-col h-full p-5">
      <ScreenHeader title="Manual" onBack={onBack} onClose={onClose} />
      <h2 className="text-base font-semibold text-gray-900 mb-3">{title}</h2>
      <div className="text-xs text-gray-600 leading-relaxed space-y-3 overflow-y-auto flex-1">
        {children}
      </div>
    </div>
  );
}

function TutorialesScreen({
  onSelect,
  onClose,
}: {
  onSelect: (s: Screen) => void;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const filtered = TUTORIAL_ITEMS.filter((i) =>
    i.label.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <div className="flex flex-col h-full p-5">
      <ScreenHeader title="Tutoriales" onBack={onClose} onClose={onClose} />
      <div className="relative mb-4">
        <Search
          size={12}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          type="text"
          placeholder="Buscar"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full pl-8 pr-3 py-1.5 text-xs border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-purple-300"
        />
      </div>
      <ul className="flex flex-col gap-0.5 flex-1">
        {filtered.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => onSelect(item.id)}
              className="w-full text-left text-xs py-2 px-1 text-gray-800 hover:text-purple-700 hover:bg-purple-50 rounded-md transition-colors flex items-start gap-2"
            >
              <span className="mt-0.5 text-gray-400">•</span>
              {item.label}
            </button>
          </li>
        ))}
      </ul>
      <button
        onClick={onClose}
        className="text-xs text-gray-500 hover:text-gray-700 py-2 mt-3"
      >
        Volver
      </button>
    </div>
  );
}

function VideoTutorialScreen({
  title,
  onBack,
  onClose,
}: {
  title: string;
  onBack: () => void;
  onClose: () => void;
}) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="flex flex-col h-full p-5">
      <ScreenHeader title="Tutoriales" onBack={onBack} onClose={onClose} />
      <h2 className="text-sm font-semibold text-gray-900 mb-4">{title}</h2>
      <div
        className="relative w-full rounded-xl overflow-hidden bg-gray-200 cursor-pointer"
        style={{ aspectRatio: "16/9" }}
        onClick={() => setPlaying(!playing)}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-11 h-11 rounded-full bg-white/80 flex items-center justify-center shadow-md hover:scale-110 transition-transform">
            {playing ? (
              <span className="flex gap-1">
                <span className="w-1.5 h-4 bg-gray-700 rounded-sm" />
                <span className="w-1.5 h-4 bg-gray-700 rounded-sm" />
              </span>
            ) : (
              <Play
                size={18}
                className="text-gray-700 ml-0.5"
                fill="currentColor"
              />
            )}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-black/40 to-transparent flex items-center px-3 gap-2">
          <Volume2 size={11} className="text-white" />
          <div className="flex-1 h-0.5 bg-white/40 rounded-full" />
        </div>
      </div>
      <p className="mt-3 text-[10px] text-gray-500 leading-relaxed">
        Seguí los pasos del video para aprender a realizar esta tarea en la
        aplicación de manera correcta.
      </p>
    </div>
  );
}

// ─── Success toast ────────────────────────────────────────────────────────────

function SuccessScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center h-full p-8 text-center">
      <div className="text-5xl mb-4">🌱</div>
      <h2 className="text-base font-bold text-gray-900 mb-2">
        ¡Siembra confirmada!
      </h2>
      <p className="text-xs text-gray-500 mb-6 leading-relaxed">
        Tu siembra de Liláceas fue registrada exitosamente. La podés seguir
        desde la sección de siembras.
      </p>
      <button
        onClick={onBack}
        className="px-6 py-2 text-xs font-semibold bg-purple-700 text-white rounded-lg hover:bg-purple-800 transition-colors"
      >
        Volver al inicio
      </button>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [activeNav, setActiveNav] = useState("siembras-pendientes");
  const [selectedCultivo, setSelectedCultivo] = useState<string>("cebolla");
  const [selectedModulo, setSelectedModulo] = useState<number>(3);
  const [success, setSuccess] = useState(false);
  const [configuredModulos, setConfiguredModulos] = useState<
    Map<number, string[]>
  >(new Map());

  const goHome = () => {
    setScreen("home");
    setActiveNav("siembras-pendientes");
    setSuccess(false);
  };

  const handleNavSelect = (id: string) => {
    setActiveNav(id);
    if (id === "manual") setScreen("manual");
    else if (id === "tutoriales") setScreen("tutoriales");
    else if (id === "siembras-aceptadas") setScreen("siembras-aceptadas");
    else if (id === "siembras-pendientes")
      setScreen("siembras-pendientes-screen");
    else setScreen("home");
  };

  const renderScreen = () => {
    if (success) return <SuccessScreen onBack={goHome} />;

    switch (screen) {
      case "home":
        return (
          <HomeScreen
            activeNav={activeNav}
            onNavSelect={handleNavSelect}
            onBell={() => setScreen("notifications")}
          />
        );

      case "notifications":
        return (
          <NotificationsScreen
            onVerFamilia={() => setScreen("familia-info")}
            onAceptar={() => setScreen("siembras-aceptadas")}
            onClose={goHome}
          />
        );

      case "familia-info":
        return (
          <FamiliaInfoScreen
            onVerCultivo={(id) => {
              setSelectedCultivo(id);
              setScreen("cultivo-detalle");
            }}
            onAceptar={() => setScreen("siembras-aceptadas")}
            onBack={() => setScreen("notifications")}
          />
        );

      case "cultivo-detalle":
        return (
          <DetaleCultivoScreen
            cultivoId={selectedCultivo}
            onBack={() => setScreen("familia-info")}
          />
        );

      case "siembras-aceptadas":
        return (
          <SiembrasAceptadasScreen
            onSolicitud={() => setScreen("seleccionar-modulo")}
            onBack={goHome}
          />
        );

      case "seleccionar-modulo":
        return (
          <SeleccionarModuloScreen
            onBack={() => setScreen("siembras-aceptadas")}
            onGuardar={(id) => {
              setSelectedModulo(id);
              setScreen("seleccionar-cultivos");
            }}
            configuredModulos={configuredModulos}
          />
        );

      case "seleccionar-cultivos":
        return (
          <SeleccionarCultivosScreen
            moduloId={selectedModulo}
            onBack={() => setScreen("seleccionar-modulo")}
            onSave={(cultivos) => {
              setConfiguredModulos((prev) =>
                new Map(prev).set(selectedModulo, cultivos),
              );
              setTimeout(goHome, 1200);
            }}
          />
        );

      case "siembras-pendientes-screen":
        return (
          <SiembrasPendientesScreen
            onSiembraSelect={() => setScreen("confirmar-siembra")}
            onBack={goHome}
          />
        );

      case "confirmar-siembra":
        return (
          <ConfirmarSiembraScreen
            onConfirmar={() => setSuccess(true)}
            onBack={() => setScreen("siembras-pendientes-screen")}
          />
        );

      case "manual":
        return <ManualScreen onSelect={(s) => setScreen(s)} onClose={goHome} />;
      case "manual-desvios":
        return (
          <ManualDetailScreen
            title="Desvíos"
            onBack={() => setScreen("manual")}
            onClose={goHome}
          >
            <p>
              Los desvíos son notificados y tratados automáticamente mediante
              una acción correctora.
            </p>
            <p>
              Usted podrá ver el historial de desvíos para un cultivo en la
              sección reportes.
            </p>
            <p>
              También podrá acceder al detalle del desvío tanto desde la sección
              reportes como desde la sección de notificaciones.
            </p>
          </ManualDetailScreen>
        );
      case "manual-introduccion":
        return (
          <ManualDetailScreen
            title="Introducción"
            onBack={() => setScreen("manual")}
            onClose={goHome}
          >
            <p>
              Bienvenido al manual de Huerta Urbana. Aquí encontrará toda la
              información necesaria para gestionar su huerta.
            </p>
          </ManualDetailScreen>
        );
      case "manual-familias-m":
        return (
          <ManualDetailScreen
            title="Carga de nuevas familias"
            onBack={() => setScreen("manual")}
            onClose={goHome}
          >
            <p>
              Para cargar una nueva familia, diríjase a "Gestión de Familias"
              desde el menú principal y complete los datos requeridos.
            </p>
          </ManualDetailScreen>
        );
      case "manual-reportes":
        return (
          <ManualDetailScreen
            title="Generación de reportes"
            onBack={() => setScreen("manual")}
            onClose={goHome}
          >
            <p>
              Los reportes se generan automáticamente al finalizar cada ciclo de
              siembra o bajo demanda desde la sección Reportes.
            </p>
          </ManualDetailScreen>
        );
      case "manual-modulos":
        return (
          <ManualDetailScreen
            title="Módulos"
            onBack={() => setScreen("manual")}
            onClose={goHome}
          >
            <p>
              Los módulos son las unidades físicas de cultivo. Cada uno tiene
              sensores de temperatura, humedad y luminosidad.
            </p>
          </ManualDetailScreen>
        );
      case "manual-siembras":
        return (
          <ManualDetailScreen
            title="Siembras"
            onBack={() => setScreen("manual")}
            onClose={goHome}
          >
            <p>
              Una siembra es el registro de un cultivo en un módulo. Estados
              posibles: pendiente, activa o cosechada.
            </p>
          </ManualDetailScreen>
        );
      case "tutoriales":
        return (
          <TutorialesScreen onSelect={(s) => setScreen(s)} onClose={goHome} />
        );
      case "tutorial-siembra":
        return (
          <VideoTutorialScreen
            title="Comenzar nueva siembra"
            onBack={() => setScreen("tutoriales")}
            onClose={goHome}
          />
        );
      case "tutorial-familias":
        return (
          <VideoTutorialScreen
            title="Gestión de familias"
            onBack={() => setScreen("tutoriales")}
            onClose={goHome}
          />
        );
      case "tutorial-cosecha":
        return (
          <VideoTutorialScreen
            title="Cosecha"
            onBack={() => setScreen("tutoriales")}
            onClose={goHome}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{
        background: "linear-gradient(135deg, #e8f5e9 0%, #f3e5f5 100%)",
      }}
    >
      <div
        className="relative bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col"
        style={{ width: 288, minHeight: 560, maxHeight: 660 }}
      >
        {/* Status bar */}
        <div className="flex items-center justify-between px-5 pt-3 pb-1 bg-white flex-shrink-0">
          <span className="text-[10px] font-medium text-gray-400">9:41</span>
          <div className="flex gap-1 items-center">
            <div className="w-3 h-1.5 bg-gray-400 rounded-sm" />
            <div className="w-1 h-1 rounded-full bg-gray-400" />
          </div>
        </div>

        {/* Screen */}
        <div
          className="flex-1 overflow-y-auto"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          {renderScreen()}
        </div>

        {/* Home indicator */}
        <div className="flex justify-center pb-3 pt-1 flex-shrink-0">
          <div className="w-20 h-1 bg-gray-300 rounded-full" />
        </div>
      </div>
    </div>
  );
}

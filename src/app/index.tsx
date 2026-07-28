import {
  ArrowLeft,
  Bell,
  ChevronRight,
  Droplet,
  Home,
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
  | "confirmar-siembra"
  | "familias-list"
  | "siembras-en-curso"
  | "reportes-list"
  | "reporte-detalle"
  | "cosecha-detalle"
  | "cosecha-modulo-cultivos";

// ─── Data ────────────────────────────────────────────────────────────────────

const CULTIVOS = [
  // LILÁCEAS
  {
    id: "ajo",
    familiaId: "lilaceas",
    nombre: "Ajo",
    emoji: "🧄",
    bg: "#fef9c3",
    resumen: "Bulbo de propiedades med...",
    descripcion:
      "Planta bulbosa perenne con múltiples propiedades medicinales y culinarias.",
    guia: ["Plantar los dientes a 5 cm.", "Regar moderadamente."],
  },
  {
    id: "cebolla",
    familiaId: "lilaceas",
    nombre: "Cebolla",
    emoji: "🧅",
    bg: "#fef3c7",
    resumen: "Hortaliza versátil y con multi...",
    descripcion:
      "Hortaliza versátil con múltiples usos (culinarios y medicinales).",
    guia: ["Cebolla Blanca: ideal para guisos.", "Cebolla Morada: ensaladas."],
  },
  {
    id: "puerro",
    familiaId: "lilaceas",
    nombre: "Puerro",
    emoji: "🌿",
    bg: "#dcfce7",
    resumen: "Verdura de tallo largo y clim...",
    descripcion: "Verdura de tallo largo que tolera climas fríos.",
    guia: ["Plantar en surcos profundos.", "Cosechar antes de que florezca."],
  },
  {
    id: "verdeo",
    familiaId: "lilaceas",
    nombre: "Verdeo",
    emoji: "🌱",
    bg: "#f0fdf4",
    resumen: "Hojas verdes comestibles.",
    descripcion: "Variedad de cebolla aprovechada por sus tallos y hojas.",
    guia: ["Corte constante de hojas.", "Riego frecuente."],
  },
  {
    id: "chalota",
    familiaId: "lilaceas",
    nombre: "Chalota",
    emoji: "🧅",
    bg: "#fce7f3",
    resumen: "Sabor suave y dulce.",
    descripcion: "Pequeño bulbo parecido a la cebolla, de sabor suave.",
    guia: ["Plantar a 3 cm de profundidad.", "Suelo suelto."],
  },

  // TUBÉRCULOS
  {
    id: "papa",
    familiaId: "tuberculos",
    nombre: "Papa",
    emoji: "🥔",
    bg: "#fef3c7",
    resumen: "Tubérculo andino.",
    descripcion: "Cultivo esencial y calórico. Necesita suelo profundo.",
    guia: ["Aporcar la tierra.", "Sol pleno."],
  },
  {
    id: "batata",
    familiaId: "tuberculos",
    nombre: "Batata",
    emoji: "🍠",
    bg: "#ffedd5",
    resumen: "Sabor dulce y rica en Vitamina A.",
    descripcion: "Planta trepadora/rastrera cuyo tubérculo es muy nutritivo.",
    guia: ["No tolera heladas.", "Riego abundante."],
  },
  {
    id: "zanahoria",
    familiaId: "tuberculos",
    nombre: "Zanahoria",
    emoji: "🥕",
    bg: "#ffedd5",
    resumen: "Raíz rica en carotenos.",
    descripcion: "Raíz naranja crujiente, necesita suelos sin piedras.",
    guia: ["Sembrado directo.", "Mantener la humedad constante."],
  },

  // LEGUMINOSAS
  {
    id: "arveja",
    familiaId: "leguminosas",
    nombre: "Arveja",
    emoji: "🌱",
    bg: "#dcfce7",
    resumen: "Legumbre trepadora verde.",
    descripcion: "Planta de clima fresco, produce vainas dulces.",
    guia: ["Necesita enrejado para trepar.", "Suelo húmedo."],
  },
  {
    id: "lenteja",
    familiaId: "leguminosas",
    nombre: "Lenteja",
    emoji: "🥜",
    bg: "#fef3c7",
    resumen: "Pequeña legumbre rica en hierro.",
    descripcion: "Planta baja, muy resistente a la sequía.",
    guia: ["Siembra a voleo.", "Poco requerimiento de agua."],
  },
  {
    id: "haba",
    familiaId: "leguminosas",
    nombre: "Haba",
    emoji: "🥜",
    bg: "#dcfce7",
    resumen: "Legumbre robusta de invierno.",
    descripcion: "Planta de gran porte y granos grandes.",
    guia: ["Soporta frío intenso.", "Entutorar cuando crece."],
  },
];

// ─── Mock Data for Reports ───────────────────────────────────────────────────

const generateMockEnvironmentData = () => {
  const data = [];
  for (let i = 0; i < 156; i++) {
    const d = new Date(2024, 0, 1);
    d.setDate(d.getDate() + i * 7);
    data.push({
      date: d,
      luz: 40 + Math.random() * 40,
      humedad: 30 + Math.random() * 50,
      temperatura: 15 + Math.random() * 20,
    });
  }
  return data;
};
const MOCK_ENVIRONMENT_DATA = generateMockEnvironmentData();

const MOCK_ACTIONS_DATA = [
  {
    date: new Date(2026, 6, 10, 18, 15),
    title: "Despliegue de invernadero",
    icon: "Home",
  },
  {
    date: new Date(2026, 6, 12, 9, 30),
    title: "Abrir llave de paso de agua",
    icon: "Droplet",
  },
  {
    date: new Date(2026, 5, 5, 14, 0),
    title: "Control de plagas preventivo",
    icon: "Home",
  },
  {
    date: new Date(2025, 10, 15, 10, 0),
    title: "Rotación de cultivos",
    icon: "Home",
  },
  {
    date: new Date(2025, 9, 2, 8, 45),
    title: "Despliegue de invernadero",
    icon: "Home",
  },
  {
    date: new Date(2024, 2, 10, 11, 20),
    title: "Inicio de temporada",
    icon: "Home",
  },
];

const MOCK_HARVESTS = [
  {
    date: new Date(2026, 5, 20),
    moduloId: 2,
    crops: { cebolla: 10, puerro: 5 },
  }, // Liláceas
  {
    date: new Date(2025, 10, 10),
    moduloId: 3,
    crops: { papa: 20, zanahoria: 15 },
  }, // Tubérculos 2025
  { date: new Date(2024, 11, 5), moduloId: 4, crops: { cebolla: 12, ajo: 8 } }, // Liláceas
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

const LILACEAS_ACEPTADA = {
  id: "lilaceas",
  nombre: "Liláceas",
  emoji: "🧄",
  bg: "#ede9fe",
  info: "Desde Marzo 2026 hasta Junio 2026",
  estado: "Ver modulo",
};

const SIEMBRAS_ACEPTADAS = [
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
    emoji: "🥜",
    bg: "#dcfce7",
    info: "Desde Mayo 2026 hasta Septiembre 2026",
    estado: "Ver modulo",
  },
];

const SIEMBRAS_PENDIENTES = [
  {
    id: "tuberculos",
    nombre: "Tubérculos",
    emoji: "🥔",
    bg: "#fef3c7",
    info: "Módulo 2 · Desde Abril 2026",
    cultivos: ["Papa", "Batata"],
  },
  {
    id: "leguminosas",
    nombre: "Leguminosas",
    emoji: "🥜",
    bg: "#dcfce7",
    info: "Módulo 5 · Desde Mayo 2026",
    cultivos: ["Arveja", "Lenteja"],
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
  { id: "siembras-en-curso", label: "Siembras en curso" },
  { id: "reportes", label: "Reportes" },
  { id: "familias", label: "Familias" },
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
  disabled,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex-1 py-2 text-xs font-semibold text-white rounded-lg transition-colors ${
        disabled
          ? "bg-purple-300 cursor-not-allowed"
          : "bg-purple-700 hover:bg-purple-800"
      }`}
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

function SimpleCalendar({
  selectedDate,
  onSelect,
  maxDate,
  colorScheme = "red",
}: {
  selectedDate: Date | null;
  onSelect: (date: Date) => void;
  maxDate?: Date | null;
  colorScheme?: "red" | "yellow";
}) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const startOffset = firstDay === 0 ? 6 : firstDay - 1;

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const days = ["L", "M", "X", "J", "V", "S", "D"];

  const calendarDays = [];
  for (let i = 0; i < startOffset; i++) calendarDays.push(null);
  for (let i = 1; i <= daysInMonth; i++) calendarDays.push(i);

  const monthNames = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
  ];

  const colors = {
    red: {
      bg: "bg-red-100",
      border: "border-red-200",
      headerBg: "bg-red-400",
      headerText: "text-white",
      dayText: "text-red-500",
      selectedBg: "bg-red-500",
      selectedText: "text-white",
      hoverBg: "hover:bg-red-200",
    },
    yellow: {
      bg: "bg-yellow-100",
      border: "border-yellow-200",
      headerBg: "bg-yellow-300",
      headerText: "text-yellow-900",
      dayText: "text-yellow-700",
      selectedBg: "bg-yellow-500",
      selectedText: "text-white",
      hoverBg: "hover:bg-yellow-200",
    },
  }[colorScheme];

  return (
    <div
      className={`${colors.bg} rounded-xl overflow-hidden border ${colors.border} mb-5`}
    >
      <div
        className={`${colors.headerBg} ${colors.headerText} text-center py-2 flex justify-between px-4 items-center`}
      >
        <button
          onClick={() => setCurrentMonth(new Date(year, month - 1, 1))}
          className="px-2 py-0.5 rounded hover:bg-black/10 transition-colors"
        >
          {"<"}
        </button>
        <p className="text-xs font-bold">
          {monthNames[month]} {year}
        </p>
        <button
          onClick={() => setCurrentMonth(new Date(year, month + 1, 1))}
          className="px-2 py-0.5 rounded hover:bg-black/10 transition-colors"
        >
          {">"}
        </button>
      </div>
      <div className="p-3">
        <div className="grid grid-cols-7 mb-1">
          {days.map((d) => (
            <div
              key={d}
              className={`text-center text-[9px] font-semibold ${colors.dayText}`}
            >
              {d}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-y-1">
          {calendarDays.map((day, idx) => {
            if (!day) return <div key={`empty-${idx}`} />;
            const date = new Date(year, month, day);
            date.setHours(0, 0, 0, 0);
            let max = maxDate ? new Date(maxDate) : null;
            if (max) max.setHours(0, 0, 0, 0);

            const disabled = max ? date > max : false;
            const isSelected =
              selectedDate &&
              selectedDate.getDate() === day &&
              selectedDate.getMonth() === month &&
              selectedDate.getFullYear() === year;

            return (
              <button
                key={day}
                disabled={disabled}
                onClick={() => onSelect(date)}
                className={`text-center text-[10px] py-1 rounded-full mx-0.5 my-0.5 transition-colors ${
                  disabled
                    ? "opacity-30 cursor-not-allowed"
                    : isSelected
                      ? `${colors.selectedBg} ${colors.selectedText} font-bold`
                      : `${colors.dayText} ${colors.hoverBg}`
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── Screens ─────────────────────────────────────────────────────────────────

function HomeScreen({
  activeNav,
  onNavSelect,
  onBell,
  notificacionesCount = 1,
}: {
  activeNav: string;
  onNavSelect: (id: string) => void;
  onBell: () => void;
  notificacionesCount?: number;
}) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-5 pt-5 pb-3">
        <span className="text-[10px] text-gray-400 font-medium tracking-wide">
          Huerta urbana
        </span>
        <button onClick={onBell} className="relative">
          <Bell size={19} className="text-gray-500" />
          {notificacionesCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[8px] rounded-full w-3.5 h-3.5 flex items-center justify-center font-bold">
              {notificacionesCount}
            </span>
          )}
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
  hasNotification,
  hasHarvestNotification,
  onVerFamilia,
  onVerSiembraCosecha,
  onAceptar,
  onRechazar,
  onClose,
}: {
  hasNotification: boolean;
  hasHarvestNotification?: boolean;
  onVerFamilia: () => void;
  onVerSiembraCosecha?: () => void;
  onAceptar: () => void;
  onRechazar: () => void;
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

      {hasHarvestNotification && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 mb-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-gray-400">
              24 de Julio - 10:00 hs
            </span>
          </div>
          <p className="text-sm font-bold text-gray-900 mb-1 leading-tight">
            ¡Se acerca la cosecha de una de tus siembras!
          </p>
          <p className="text-xs text-gray-600 mb-1">Cosecha de Tubérculos</p>
          <p className="text-[10px] text-gray-400 mb-4">
            Desde Marzo 2026 hasta Julio 2026
          </p>
          <div className="flex justify-between items-center">
            <button
              onClick={() => {}}
              className="text-[11px] font-semibold text-red-500 hover:text-red-700 transition-colors"
            >
              Descartar
            </button>
            <button
              onClick={onVerSiembraCosecha}
              className="text-[11px] font-semibold text-purple-700 hover:text-purple-900 transition-colors"
            >
              Ver siembra
            </button>
          </div>
        </div>
      )}

      {/* Notification card */}
      {hasNotification && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 mb-3">
          <p className="text-sm font-bold text-gray-900 mb-1">
            ¡Comenzó la temporada de siembra!
          </p>
          <p className="text-xs text-gray-600 mb-1 leading-relaxed">
            Es temporada de Liláceas. Elijamos algunos cultivos para siembras.
          </p>
          <p className="text-[10px] text-gray-400 mb-4">
            desde Julio de 2026 hasta Octubre de 2026
          </p>
          <div className="flex gap-2">
            <button
              onClick={onRechazar}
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
      )}

      {!hasNotification && !hasHarvestNotification && (
        <p className="text-[10px] text-gray-400 text-center mt-2">
          No hay más notificaciones
        </p>
      )}
    </div>
  );
}

// S2 - Información Familia
function FamiliaInfoScreen({
  readOnly = false,
  familia,
  onVerCultivo,
  onAceptar,
  onRechazar,
  onBack,
}: {
  readOnly?: boolean;
  familia?: any;
  onVerCultivo: (cultivoId: string) => void;
  onAceptar?: () => void;
  onRechazar?: () => void;
  onBack: () => void;
}) {
  const nombre = familia?.nombre || "Liláceas";
  const info = familia?.info || "desde Marzo de 2026 hasta Junio de 2026";
  const infoFamilia = {
    lilaceas: {
      desc: (
        <>
          La familia <span className="font-semibold">{nombre}</span> está
          compuesta por las plantas que siguen la misma temporada de siembra, y
          comparten condiciones: meteorológicas y de suelo.
        </>
      ),
      temp: "10–25°C",
      hum: "60–70%",
      luz: "6–8 hs",
    },
    tuberculos: {
      desc: (
        <>
          La familia <span className="font-semibold">{nombre}</span> agrupa
          plantas que desarrollan gruesos tallos subterráneos. Requieren suelos
          sueltos y riegos profundos.
        </>
      ),
      temp: "15–20°C",
      hum: "70–80%",
      luz: "8–10 hs",
    },
    leguminosas: {
      desc: (
        <>
          Las <span className="font-semibold">{nombre}</span> fijan nitrógeno en
          el suelo y sus frutos son vainas. Toleran muy bien climas templados a
          frescos.
        </>
      ),
      temp: "12–22°C",
      hum: "50–60%",
      luz: "6–8 hs",
    },
  }[(familia?.id as "lilaceas" | "tuberculos" | "leguminosas") || "lilaceas"];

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
          {nombre}
        </h2>
        <p className="text-[10px] text-gray-400 mb-3">{info}</p>

        <p className="text-xs text-gray-600 leading-relaxed mb-4">
          {infoFamilia.desc}
        </p>

        {/* Sensor grid */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {[
            {
              icon: "🌡️",
              label: "Temperatura",
              val: infoFamilia.temp,
            },
            { icon: "💧", label: "Humedad", val: infoFamilia.hum },
            { icon: "☀️", label: "Luz", val: infoFamilia.luz },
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
        {CULTIVOS.filter(
          (c) => c.familiaId === (familia?.id || "lilaceas"),
        ).map((c) => (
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
        {!readOnly && (
          <div className="flex gap-2">
            <BtnOutline
              label="Rechazar"
              onClick={onRechazar || onBack}
              danger
            />
            <BtnPrimary label="Aceptar siembra" onClick={onAceptar || onBack} />
          </div>
        )}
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
  siembras,
  onSolicitud,
  onBack,
}: {
  siembras: typeof SIEMBRAS_ACEPTADAS;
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
        {siembras.map((s) => (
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
  familia,
  onBack,
  onSelect,
  configuredModulos,
  familiaToModulo,
}: {
  familia: any;
  onBack: () => void;
  onSelect: (moduloId: number) => void;
  configuredModulos: Map<number, string[]>;
  familiaToModulo: Map<string, number>;
}) {
  return (
    <div className="flex flex-col h-full p-5">
      {/* Header card */}
      <div className="flex items-center gap-3 mb-4 bg-purple-50 rounded-xl p-3 border border-purple-100">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center text-xl flex-shrink-0"
          style={{ backgroundColor: familia?.bg ?? "#e9d5ff" }}
        >
          {familia?.emoji ?? "🌱"}
        </div>
        <div>
          <p className="text-sm font-bold text-gray-900">
            Familia {familia?.nombre}
          </p>
          <p className="text-[10px] text-gray-500">
            {familia?.info ?? "Temporada de siembra"}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 mb-1">
        <button
          onClick={onBack}
          className="text-gray-500 hover:text-gray-700 transition-colors p-1"
        >
          <ArrowLeft size={17} />
        </button>
        <p className="text-xs font-semibold text-gray-800">
          Módulos disponibles
        </p>
      </div>
      <p className="text-[10px] text-gray-500 mb-3 leading-relaxed">
        Seleccione un módulo para elegir los cultivos que se plantarán en él
      </p>

      <div className="grid grid-cols-2 gap-2 flex-1 content-start">
        {MODULOS.map((mod) => {
          const configuredCultivos = configuredModulos.get(mod.id);
          const isConfigured = !!configuredCultivos;
          const occupiedByAnotherFamily = Array.from(
            familiaToModulo.entries(),
          ).some(
            ([fId, assignedModulo]) =>
              assignedModulo === mod.id && fId !== familia?.id,
          );

          const disabled =
            (!mod.disponible && !isConfigured) || occupiedByAnotherFamily;

          return (
            <button
              key={mod.id}
              onClick={() => !disabled && onSelect(mod.id)}
              disabled={disabled}
              className={`rounded-xl border p-2.5 text-left transition-all ${
                disabled
                  ? "bg-gray-100 border-gray-200 opacity-60 cursor-not-allowed"
                  : isConfigured
                    ? "bg-green-50 border-green-400"
                    : "bg-white border-gray-200 hover:border-purple-300"
              }`}
            >
              <div
                className={`w-full h-10 rounded-lg mb-1.5 flex items-center justify-center text-base ${
                  disabled
                    ? "bg-gray-200"
                    : isConfigured
                      ? "bg-green-100"
                      : "bg-gray-200"
                }`}
              >
                {disabled ? "🚫" : isConfigured ? "✅" : "🌱"}
              </div>
              <p
                className={`text-[10px] font-semibold ${disabled ? "text-gray-500" : isConfigured ? "text-green-700" : "text-gray-700"}`}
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
    </div>
  );
}

// S4.1 - Seleccionar Cultivos para un módulo
function SeleccionarCultivosScreen({
  moduloId,
  familia,
  initialCultivos = [],
  onBack,
  onSave,
}: {
  moduloId: number;
  familia: any;
  initialCultivos?: string[];
  onBack: () => void;
  onSave: (cultivos: string[]) => void;
}) {
  const [selected, setSelected] = useState<Set<string>>(() => {
    const ids = initialCultivos
      .map((nombre) => CULTIVOS.find((c) => c.nombre === nombre)?.id)
      .filter(Boolean) as string[];
    return new Set(ids);
  });
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  const toggle = (id: string) => {
    setError("");
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleGuardar = () => {
    if (selected.size === 0) {
      setError("Debes seleccionar al menos un cultivo para continuar");
      return;
    }
    const nombres = CULTIVOS.filter((c) => selected.has(c.id)).map(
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
          Cultivos para Módulo {moduloId} ({familia?.nombre ?? "Liláceas"})
        </p>
        <div className="w-7" />
      </div>

      <div className="grid grid-cols-2 gap-2 flex-1 content-start">
        {CULTIVOS.filter(
          (c) => c.familiaId === (familia?.id || "lilaceas"),
        ).map((c) => {
          const isAdded = selected.has(c.id);
          return (
            <button
              key={c.id}
              onClick={() => toggle(c.id)}
              className={`w-full text-left rounded-xl border p-2 flex items-center gap-2 transition-colors ${
                isAdded
                  ? "bg-green-50 border-green-300"
                  : "bg-white border-gray-200"
              }`}
            >
              <PlantThumb emoji={c.emoji} bg={c.bg} size={32} />
              <p className="text-[10px] font-semibold text-gray-700 flex-1 truncate">
                {c.nombre}
              </p>
              <div
                className={`flex-shrink-0 transition-colors ${
                  isAdded ? "text-red-400" : "text-green-500"
                }`}
              >
                {isAdded ? (
                  <Trash2 size={13} />
                ) : (
                  <Plus size={14} strokeWidth={2.5} />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {error ? <p className="text-xs text-red-600 mb-2">{error}</p> : null}
      <div className="flex gap-2 mt-4">
        <BtnOutline label="Cancelar" onClick={onBack} />
        <BtnPrimary label="Guardar" onClick={handleGuardar} />
      </div>
    </div>
  );
}

// S5 - Siembras pendientes
function SiembrasPendientesScreen({
  siembras,
  onSiembraSelect,
  onBack,
}: {
  siembras: typeof SIEMBRAS_PENDIENTES;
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
        {siembras.map((s) => (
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

function ConfirmarSiembraScreen({
  siembra,
  onConfirmar,
  onBack,
}: {
  siembra: any;
  onConfirmar: () => void;
  onBack: () => void;
}) {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [error, setError] = useState("");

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
        <div
          className="w-16 h-16 rounded-xl flex items-center justify-center text-3xl flex-shrink-0"
          style={{ backgroundColor: siembra?.bg ?? "#ede9fe" }}
        >
          {siembra?.emoji ?? "🧄"}
        </div>
        <div>
          <p className="text-sm font-bold text-gray-900">
            {siembra?.nombre ?? "Familia"}
          </p>
          <p className="text-[10px] text-gray-500">
            {siembra?.id === "lilaceas"
              ? "Seco, Marrón, textura rugosa"
              : "Semillas listas para siembra"}
          </p>
        </div>
      </div>

      {siembra?.cultivos && siembra.cultivos.length > 0 && (
        <div className="mb-4">
          <p className="text-xs font-semibold text-gray-700 mb-2">
            Cultivos seleccionados
          </p>
          <div className="flex flex-wrap gap-1.5">
            {siembra.cultivos.map((c: string) => (
              <span
                key={c}
                className="text-[10px] bg-purple-50 text-purple-700 border border-purple-200 px-2 py-0.5 rounded-full font-medium"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      )}

      <p className="text-xs font-semibold text-gray-700 mb-3">
        Fecha de siembra
      </p>

      {/* Calendar */}
      <SimpleCalendar
        selectedDate={selectedDate}
        onSelect={(date) => {
          setSelectedDate(date);
          setError("");
        }}
        colorScheme="red"
      />

      {error ? <p className="text-xs text-red-600 mt-2 mb-1">{error}</p> : null}

      <div className="flex gap-2">
        <BtnOutline label="Cancelar" onClick={onBack} />
        <BtnPrimary
          label="Confirmar"
          onClick={() => {
            if (!selectedDate) {
              setError("Debes seleccionar una fecha para confirmar la siembra");
              return;
            }
            onConfirmar();
          }}
        />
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

// ─── Familias y Siembras en curso ───────────────────────────────────────────────

function SiembrasEnCursoScreen({
  siembras,
  onBack,
}: {
  siembras: any[];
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
        <h2 className="text-base font-bold text-gray-900">Siembras en curso</h2>
      </div>
      <p className="text-[10px] text-gray-500 mb-4 leading-relaxed">
        Seguimiento de las siembras que ya fueron confirmadas.
      </p>

      <div className="flex flex-col gap-2 flex-1">
        {siembras.map((s) => (
          <div
            key={s.id}
            className="flex items-center gap-3 bg-white rounded-xl border border-gray-100 shadow-sm p-3 text-left w-full"
          >
            <PlantThumb emoji={s.emoji} bg={s.bg} size={40} />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-800">{s.nombre}</p>
              <p className="text-[10px] text-gray-500">{s.info}</p>
            </div>
            <div className="flex items-center justify-center bg-green-100 text-green-700 text-[10px] font-bold px-2 py-1 rounded-full">
              Activa
            </div>
          </div>
        ))}
        {siembras.length === 0 && (
          <p className="text-xs text-gray-400 text-center mt-4">
            No hay siembras en curso.
          </p>
        )}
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

function FamiliasListScreen({
  onFamiliaSelect,
  onBack,
}: {
  onFamiliaSelect: (id: string) => void;
  onBack: () => void;
}) {
  const todasLasFamilias = [
    LILACEAS_ACEPTADA,
    {
      id: "tuberculos",
      nombre: "Tubérculos",
      emoji: "🥔",
      bg: "#fef3c7",
      info: "Desde Abril 2026 hasta Agosto 2026",
    },
    {
      id: "leguminosas",
      nombre: "Leguminosas",
      emoji: "🥜",
      bg: "#dcfce7",
      info: "Desde Mayo 2026 hasta Septiembre 2026",
    },
  ];

  return (
    <div className="flex flex-col h-full p-5">
      <div className="flex items-center gap-3 mb-1">
        <button
          onClick={onBack}
          className="text-gray-500 hover:text-gray-700 p-1"
        >
          <ArrowLeft size={17} />
        </button>
        <h2 className="text-base font-bold text-gray-900">Familias</h2>
      </div>
      <p className="text-[10px] text-gray-500 mb-4 leading-relaxed">
        Selecciona una familia para ver su información y cultivos asociados.
      </p>

      <div className="flex flex-col gap-2 flex-1">
        {todasLasFamilias.map((f) => (
          <button
            key={f.id}
            onClick={() => onFamiliaSelect(f.id)}
            className="flex items-center gap-3 bg-white rounded-xl border border-gray-100 shadow-sm p-3 text-left hover:border-purple-200 transition-colors w-full"
          >
            <PlantThumb emoji={f.emoji} bg={f.bg} size={40} />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-800">{f.nombre}</p>
              <p className="text-[10px] text-gray-500">{f.info}</p>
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

// ─── Reportes ─────────────────────────────────────────────────────────────────

function ReportesListScreen({
  onVerReporte,
  onBack,
}: {
  onVerReporte: (id: string) => void;
  onBack: () => void;
}) {
  const [query, setQuery] = useState("");

  const familias = [
    { id: "lilaceas", nombre: "Liláceas", emoji: "🧄", bg: "#fef9c3" },
    { id: "tuberculos", nombre: "Tubérculos", emoji: "🥔", bg: "#fef3c7" },
  ];

  return (
    <div className="flex flex-col h-full p-5 relative">
      <div className="flex items-center justify-between mb-4 mt-2">
        <h2 className="text-xl font-bold text-gray-900 ml-1">Reportes</h2>
        <div className="bg-white rounded-full w-7 h-7 flex items-center justify-center text-gray-900 font-extrabold border-2 border-black cursor-pointer shadow-sm text-lg">
          ?
        </div>
      </div>

      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Escribe tu cultivo"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 border-2 border-black p-2 px-3 text-xs focus:outline-none placeholder-gray-400"
        />
        <button className="bg-purple-700 w-[38px] h-[38px] flex items-center justify-center border-2 border-black text-white hover:bg-purple-800 transition-colors">
          <Search size={18} strokeWidth={3} />
        </button>
      </div>

      <div className="flex gap-4 mb-6">
        <div className="flex-1 flex flex-col items-center">
          <span className="text-[11px] text-gray-700 mb-1">Desde</span>
          <input
            type="date"
            defaultValue="2025-03-01"
            className="border-2 border-black w-full text-center py-1.5 text-xs font-semibold bg-white focus:outline-none"
          />
        </div>
        <div className="flex-1 flex flex-col items-center">
          <span className="text-[11px] text-gray-700 mb-1">Hasta</span>
          <input
            type="date"
            defaultValue="2025-11-21"
            className="border-2 border-black w-full text-center py-1.5 text-xs font-semibold bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2.5 flex-1 overflow-y-auto pb-4">
        {familias.map((f) => (
          <div
            key={f.id}
            className="border-2 border-gray-200 flex bg-white shadow-sm h-[60px] relative"
          >
            <div
              className="w-[60px] h-full flex items-center justify-center text-3xl flex-shrink-0 border-r-2 border-gray-200"
              style={{ backgroundColor: f.bg }}
            >
              {f.emoji}
            </div>
            <div className="flex-1 p-2 flex flex-col justify-center">
              <span className="font-extrabold text-sm text-black">
                {f.nombre}
              </span>
              <button
                onClick={() => onVerReporte(f.id)}
                className="text-[10px] text-blue-700 underline text-right absolute right-3 bottom-2 hover:text-blue-900"
              >
                Ver reporte
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-auto pt-2">
        <button
          onClick={onBack}
          className="w-full py-2.5 text-xs font-semibold rounded-xl border border-purple-400 text-purple-700 hover:bg-purple-50 transition-colors"
        >
          Volver
        </button>
      </div>
    </div>
  );
}

function ReporteDetalleScreen({
  familiaId,
  cosechasConfirmadas,
  onBack,
}: {
  familiaId: string;
  cosechasConfirmadas: any[];
  onBack: () => void;
}) {
  const isLilaceas = familiaId === "lilaceas";
  const title = isLilaceas ? "Reportes de Liláceas" : "Reportes de Tubérculos";
  const [activeTab, setActiveTab] = useState("Actual");

  // Date filters
  const [fromDateStr, setFromDateStr] = useState("2026-01-01");
  const [toDateStr, setToDateStr] = useState("2026-12-31");

  const fromDate = new Date(fromDateStr + "T00:00:00");
  const toDate = new Date(toDateStr + "T23:59:59");

  // Format date to string YYYY-MM-DD
  const formatDate = (date: Date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  };

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
    if (tab === "Actual") {
      setFromDateStr("2026-01-01");
      setToDateStr("2026-12-31");
    } else if (tab === "2025") {
      setFromDateStr("2025-01-01");
      setToDateStr("2025-12-31");
    } else if (tab === "2024") {
      setFromDateStr("2024-01-01");
      setToDateStr("2024-12-31");
    }
  };

  // Date helper for serialized dates
  const safeDate = (d: any) => (d instanceof Date ? d : new Date(d));

  // Filter data
  const filteredEnv = (MOCK_ENVIRONMENT_DATA || []).filter((d) => {
    const dDate = safeDate(d.date);
    return dDate >= fromDate && dDate <= toDate;
  });
  const filteredActions = (MOCK_ACTIONS_DATA || []).filter((d) => {
    const dDate = safeDate(d.date);
    return dDate >= fromDate && dDate <= toDate;
  });
  const allHarvests = [
    ...(MOCK_HARVESTS || []),
    ...(cosechasConfirmadas || []),
  ];
  const filteredHarvests = allHarvests.filter((d) => {
    const dDate = safeDate(d.date);
    return dDate >= fromDate && dDate <= toDate;
  });

  // Harvest calculations
  const familiaCultivos = CULTIVOS.filter((c) => c.familiaId === familiaId);
  const cropTotals: Record<string, number> = {};
  for (const h of filteredHarvests) {
    for (const [cId, kg] of Object.entries(h.crops)) {
      if (typeof kg === "number" && kg > 0) {
        cropTotals[cId] = (cropTotals[cId] || 0) + kg;
      }
    }
  }

  let totalKg = 0;
  const matchedCrops = familiaCultivos.filter((c) => cropTotals[c.id]);
  const cropsDetails = matchedCrops.map((c) => {
    const kg = cropTotals[c.id];
    totalKg += kg;
    return { emoji: c.emoji, nombre: c.nombre, kg, bg: c.bg };
  });

  // SVG Chart generation
  const buildSvgPath = (data: any[], key: string, maxVal: number) => {
    if (data.length === 0) return "";
    const w = 200;
    const h = 100;
    const step = w / (data.length > 1 ? data.length - 1 : 1);
    const pts = data.map((d, i) => {
      const x = i * step;
      const y = h - (d[key] / maxVal) * h;
      return `${x},${y}`;
    });
    return `M ${pts.join(" L ")}`;
  };

  const pathLuz = buildSvgPath(filteredEnv, "luz", 100);
  const pathHum = buildSvgPath(filteredEnv, "humedad", 100);
  const pathTemp = buildSvgPath(filteredEnv, "temperatura", 50);

  // X axis labels
  let xLabels: string[] = [];
  if (filteredEnv.length > 0) {
    const dates = filteredEnv.map((d) => safeDate(d.date));
    const minD = Math.min(...dates.map((d) => d.getTime()));
    const maxD = Math.max(...dates.map((d) => d.getTime()));
    const diff = maxD - minD;

    xLabels = [0, 1, 2, 3].map((i) => {
      const d = new Date(minD + (diff * i) / 3);
      return `${d.getDate()}/${d.getMonth() + 1}/${String(d.getFullYear()).slice(-2)}`;
    });
  }

  return (
    <div className="flex flex-col h-full p-5 overflow-y-auto">
      <div className="flex items-center gap-3 mb-4">
        <button
          onClick={onBack}
          className="text-gray-500 hover:text-gray-700 p-1"
        >
          <ArrowLeft size={17} />
        </button>
        <h2 className="text-lg font-bold text-gray-900">{title}</h2>
      </div>

      <div className="flex gap-4 mb-4">
        <div className="flex-1 flex flex-col items-center">
          <span className="text-[11px] text-gray-700 mb-1">Desde</span>
          <input
            type="date"
            value={fromDateStr}
            onChange={(e) => {
              setFromDateStr(e.target.value);
              setActiveTab("");
            }}
            className="border-2 border-black w-full text-center py-1.5 text-[11px] font-semibold bg-white focus:outline-none"
          />
        </div>
        <div className="flex-1 flex flex-col items-center">
          <span className="text-[11px] text-gray-700 mb-1">Hasta</span>
          <input
            type="date"
            value={toDateStr}
            onChange={(e) => {
              setToDateStr(e.target.value);
              setActiveTab("");
            }}
            className="border-2 border-black w-full text-center py-1.5 text-[11px] font-semibold bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="flex gap-2 mb-4">
        <button
          onClick={() => handleTabClick("Actual")}
          className={`flex-1 py-1.5 text-[10px] rounded-lg border font-semibold transition-colors ${activeTab === "Actual" ? "bg-purple-600 text-white border-purple-600" : "text-purple-600 border-purple-400 hover:bg-purple-50"}`}
        >
          Actual
        </button>
        <button
          onClick={() => handleTabClick("2025")}
          className={`flex-1 py-1.5 text-[10px] rounded-lg border font-semibold transition-colors ${activeTab === "2025" ? "bg-purple-600 text-white border-purple-600" : "text-purple-600 border-purple-400 hover:bg-purple-50"}`}
        >
          2025
        </button>
        <button
          onClick={() => handleTabClick("2024")}
          className={`flex-1 py-1.5 text-[10px] rounded-lg border font-semibold transition-colors ${activeTab === "2024" ? "bg-purple-600 text-white border-purple-600" : "text-purple-600 border-purple-400 hover:bg-purple-50"}`}
        >
          2024
        </button>
      </div>

      <div className="border border-gray-200 p-2 pt-3 mb-4 bg-white shadow-sm text-[8px]">
        <div className="flex justify-center gap-3 mb-3">
          <span className="text-blue-500 font-bold flex items-center gap-1">
            <span className="w-1.5 h-0.5 bg-blue-500 rounded"></span> Luz
          </span>
          <span className="text-red-500 font-bold flex items-center gap-1">
            <span className="w-1.5 h-0.5 bg-red-500 rounded"></span> Humedad
          </span>
          <span className="text-yellow-500 font-bold flex items-center gap-1">
            <span className="w-1.5 h-0.5 bg-yellow-500 rounded"></span>{" "}
            Temperatura
          </span>
        </div>
        <div className="relative h-28 border-l border-b border-gray-300 ml-5 mb-5 mr-2">
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 200 100"
            preserveAspectRatio="none"
          >
            {pathLuz && (
              <path
                d={pathLuz}
                fill="none"
                stroke="#3b82f6"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            )}
            {pathHum && (
              <path
                d={pathHum}
                fill="none"
                stroke="#ef4444"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            )}
            {pathTemp && (
              <path
                d={pathTemp}
                fill="none"
                stroke="#eab308"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            )}
            <line
              x1="0"
              y1="25"
              x2="200"
              y2="25"
              stroke="#f3f4f6"
              strokeWidth="0.5"
            />
            <line
              x1="0"
              y1="50"
              x2="200"
              y2="50"
              stroke="#f3f4f6"
              strokeWidth="0.5"
            />
            <line
              x1="0"
              y1="75"
              x2="200"
              y2="75"
              stroke="#f3f4f6"
              strokeWidth="0.5"
            />
          </svg>
          <div className="absolute top-0 -left-5 text-gray-400">100</div>
          <div className="absolute top-1/4 -left-5 text-gray-400">75</div>
          <div className="absolute top-2/4 -left-5 text-gray-400">50</div>
          <div className="absolute top-3/4 -left-5 text-gray-400">25</div>
          <div className="absolute bottom-0 -left-4 text-gray-400">0</div>

          {/* X axis labels */}
          {xLabels.length === 4 && (
            <>
              <div className="absolute -bottom-5 left-0 -translate-x-1/2 text-[7px] text-gray-400">
                {xLabels[0]}
              </div>
              <div className="absolute -bottom-5 left-[33%] -translate-x-1/2 text-[7px] text-gray-400">
                {xLabels[1]}
              </div>
              <div className="absolute -bottom-5 left-[66%] -translate-x-1/2 text-[7px] text-gray-400">
                {xLabels[2]}
              </div>
              <div className="absolute -bottom-5 right-0 translate-x-1/2 text-[7px] text-gray-400">
                {xLabels[3]}
              </div>
            </>
          )}
        </div>
      </div>

      <div className="border border-gray-300 p-2.5 mb-5 bg-white shadow-sm flex flex-col relative">
        <span className="font-extrabold text-[13px] text-black">
          Total cosechado
        </span>
        <span className="text-[11px] text-gray-800 font-semibold">
          {totalKg}kg
        </span>
      </div>

      {cropsDetails.length > 0 && (
        <div className="flex flex-col gap-2 mb-5">
          <span className="font-medium text-[13px] text-gray-800 ml-1">
            Detalle de cosecha
          </span>
          {cropsDetails.map((c, i) => (
            <div
              key={i}
              className="border border-gray-200 flex bg-white shadow-sm h-[40px] items-center"
            >
              <div
                className="w-[40px] h-full flex items-center justify-center text-xl flex-shrink-0 border-r border-gray-200"
                style={{ backgroundColor: c.bg }}
              >
                {c.emoji}
              </div>
              <div className="flex-1 px-3 flex justify-between items-center">
                <span className="font-bold text-xs text-black">{c.nombre}</span>
                <span className="text-xs text-gray-600 font-semibold">
                  {c.kg} kg
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="flex items-center gap-1.5 mb-2.5 ml-1">
        <div className="text-black">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="8" y1="6" x2="21" y2="6"></line>
            <line x1="8" y1="12" x2="21" y2="12"></line>
            <line x1="8" y1="18" x2="21" y2="18"></line>
            <line x1="3" y1="6" x2="3.01" y2="6"></line>
            <line x1="3" y1="12" x2="3.01" y2="12"></line>
            <line x1="3" y1="18" x2="3.01" y2="18"></line>
          </svg>
        </div>
        <span className="font-medium text-[13px] text-gray-800">
          Lista de acciones
        </span>
      </div>

      <div className="flex flex-col gap-2.5 relative">
        {filteredActions.length > 0 ? (
          filteredActions.map((a, i) => {
            const actionDate = safeDate(a.date);
            return (
              <div
                key={i}
                className="border border-gray-300 flex items-stretch h-[44px] bg-white"
              >
                <div className="w-[44px] bg-[#e5e5e5] flex items-center justify-center text-gray-800 border-r border-gray-300">
                  {a.icon === "Home" ? (
                    <Home size={16} strokeWidth={2.5} />
                  ) : (
                    <Droplet size={16} strokeWidth={2.5} />
                  )}
                </div>
                <div className="flex-1 flex flex-col justify-center px-3">
                  <span className="text-[11px] font-extrabold text-black leading-tight truncate">
                    {a.title}
                  </span>
                  <span className="text-[8px] text-gray-600 font-medium">
                    {String(actionDate.getDate()).padStart(2, "0")} /{" "}
                    {String(actionDate.getMonth() + 1).padStart(2, "0")} /{" "}
                    {actionDate.getFullYear()} -{" "}
                    {String(actionDate.getHours()).padStart(2, "0")}:
                    {String(actionDate.getMinutes()).padStart(2, "0")} hs
                  </span>
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-xs text-gray-500 italic ml-1">
            No hay acciones en este período.
          </p>
        )}
      </div>

      <div className="mt-5">
        <button
          onClick={onBack}
          className="w-full py-2.5 text-xs font-semibold rounded-xl border border-purple-400 text-purple-700 hover:bg-purple-50 transition-colors"
        >
          Volver
        </button>
      </div>
    </div>
  );
}

// ─── Cosecha Screens ────────────────────────────────────────────────────────────

function CosechaDetalleScreen({
  moduloId,
  familia,
  onBack,
  onModuloSelect,
  onConfirmar,
}: {
  moduloId: number;
  familia: any;
  onBack: () => void;
  onModuloSelect: (id: number) => void;
  onConfirmar: (date: Date) => void;
}) {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  return (
    <div className="flex flex-col h-full p-5 overflow-y-auto">
      <div className="flex items-center justify-between mb-4 mt-2">
        <button
          onClick={onBack}
          className="text-gray-500 hover:text-gray-700 p-1"
        >
          <ArrowLeft size={17} />
        </button>
        <div className="w-7" />
      </div>

      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
          style={{ backgroundColor: familia?.bg ?? "#e9d5ff" }}
        >
          {familia?.emoji ?? "🌱"}
        </div>
        <div>
          <p className="text-lg font-bold text-gray-900">
            Familia {familia?.nombre ?? "Tubérculos"}
          </p>
          <p className="text-[10px] text-gray-500">
            {familia?.info ?? "Desde Marzo 2026 hasta Julio 2026"}
          </p>
        </div>
      </div>

      <p className="text-xs font-semibold text-gray-800 mb-2">
        Módulo Utilizado
      </p>
      <p className="text-[10px] text-gray-500 mb-3">
        Pulse en el módulo para administrar la cosecha
      </p>

      <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
        <button
          onClick={() => onModuloSelect(moduloId)}
          className="flex-shrink-0 flex items-center gap-2 border border-gray-200 rounded-xl p-2 pr-4 bg-white hover:border-purple-300 transition-colors w-full"
        >
          <div className="w-8 h-8 bg-amber-800/20 rounded-lg flex items-center justify-center text-amber-800 text-xs font-bold">
            M
          </div>
          <div className="text-left">
            <p className="text-[11px] font-bold text-gray-800">
              Módulo {moduloId}
            </p>
            <p className="text-[8px] text-gray-500">Cultivos asignados</p>
          </div>
        </button>
      </div>

      <SimpleCalendar
        selectedDate={selectedDate}
        onSelect={(d) => setSelectedDate(d)}
        maxDate={new Date()}
        colorScheme="yellow"
      />

      <div className="flex gap-2 mt-auto pt-2">
        <BtnOutline label="Volver" onClick={onBack} />
        <BtnPrimary
          label="Confirmar cosecha"
          disabled={!selectedDate}
          onClick={() => {
            if (selectedDate) onConfirmar(selectedDate);
          }}
        />
      </div>
    </div>
  );
}

function CosechaModuloCultivosScreen({
  moduloId,
  familia,
  harvestData,
  onBack,
  onSaveHarvest,
}: {
  moduloId: number;
  familia: any;
  harvestData: Record<string, number>;
  onBack: () => void;
  onSaveHarvest: (data: Record<string, number>) => void;
}) {
  const [localData, setLocalData] = useState<Record<string, number>>(
    harvestData || {},
  );
  const [editingCultivo, setEditingCultivo] = useState<any>(null);
  const [kgInput, setKgInput] = useState("");
  const [kgInputError, setKgInputError] = useState("");

  const validateKgInput = (value: string) => {
    if (value === "") return "";
    if (/[^0-9.]/.test(value)) return "La entrada es inválida";
    if (!/^\d*(?:\.\d*)?$/.test(value)) return "La entrada es inválida";
    return "";
  };

  const cultivosMódulo = CULTIVOS.filter(
    (c) => c.familiaId === (familia?.id || "lilaceas"),
  ).slice(0, 3);

  return (
    <div className="flex flex-col h-full p-5 relative">
      <div className="flex flex-col gap-1 mb-5 mt-2">
        <h2 className="text-xl font-bold text-gray-900 leading-tight">
          Cultivos de Módulo {moduloId}
        </h2>
        <h2 className="text-xl font-bold text-gray-900 leading-tight mb-1">
          ({familia?.nombre ?? "Liláceas"})
        </h2>
        <p className="text-[10px] text-gray-500">
          Seleccione un cultivo para ingresar o editar sus kilos cosechados
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 flex-1 content-start">
        {cultivosMódulo.map((c) => {
          const kg = localData[c.id] || 0;
          return (
            <button
              key={c.id}
              onClick={() => {
                setEditingCultivo(c);
                setKgInput(kg ? String(kg) : "");
              }}
              className="flex items-center gap-2 border border-gray-200 rounded-xl p-2 bg-white hover:border-purple-300 transition-colors text-left"
            >
              <PlantThumb emoji={c.emoji} bg={c.bg} size={28} />
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-bold text-gray-800">
                  {c.nombre}
                </p>
                <p className="text-[9px] text-gray-500">
                  {kg > 0 ? `${kg} kg` : "0 kg"}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex gap-2 mt-auto pt-2">
        <BtnOutline label="Volver" onClick={() => onSaveHarvest(localData)} />
        <BtnPrimary label="Guardar" onClick={() => onSaveHarvest(localData)} />
      </div>

      {editingCultivo && (
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center p-5 z-50">
          <div className="bg-white rounded-2xl w-full p-5 shadow-xl">
            <div className="flex items-center gap-3 mb-5">
              <PlantThumb
                emoji={editingCultivo.emoji}
                bg={editingCultivo.bg}
                size={48}
              />
              <div>
                <p className="text-xl font-bold text-gray-900">
                  {editingCultivo.nombre}
                </p>
                <p className="text-xs text-gray-500">Módulo {moduloId}</p>
              </div>
            </div>

            <p className="text-[11px] text-gray-700 mb-2 font-medium">
              Ingrese cantidad cosechada en kg
            </p>
            <input
              type="text"
              inputMode="decimal"
              value={kgInput}
              onChange={(e) => {
                const rawValue = e.target.value;
                setKgInput(rawValue);
                setKgInputError(validateKgInput(rawValue));
              }}
              className="w-full border rounded-lg p-2.5 text-sm mb-2 focus:outline-none focus:border-purple-500"
              style={{ borderColor: kgInputError ? "#f87171" : undefined }}
              placeholder="Ej: 5"
              autoFocus
            />
            {kgInputError ? (
              <p className="text-xs text-red-600 mb-4">{kgInputError}</p>
            ) : null}

            <div className="flex gap-2">
              <BtnOutline
                label="Cancelar"
                onClick={() => setEditingCultivo(null)}
              />
              <BtnPrimary
                label="Guardar"
                onClick={() => {
                  const error = validateKgInput(kgInput);
                  if (error) {
                    setKgInputError(error);
                    return;
                  }
                  const val = parseFloat(kgInput);
                  if (!isNaN(val)) {
                    setLocalData((prev) => ({
                      ...prev,
                      [editingCultivo.id]: val,
                    }));
                  }
                  setEditingCultivo(null);
                }}
              />
            </div>
          </div>
        </div>
      )}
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
  const [lilaceasAceptadas, setLilaceasAceptadas] = useState(false);
  const [lilaceasRechazadas, setLilaceasRechazadas] = useState(false);
  const [selectedFamiliaId, setSelectedFamiliaId] = useState<string>("");
  const [familiaToModulo, setFamiliaToModulo] = useState<Map<string, number>>(
    new Map(),
  );
  const [confirmadas, setConfirmadas] = useState<string[]>([]);
  const [familiaSource, setFamiliaSource] = useState<Screen>("notifications");
  const hasNotification = !lilaceasAceptadas && !lilaceasRechazadas;

  // Harvest states
  const [hasHarvestNotification, setHasHarvestNotification] = useState(true);
  const [harvestData, setHarvestData] = useState<
    Record<number, Record<string, number>>
  >({}); // moduloId -> cultivoId -> kg
  const [cosechasConfirmadas, setCosechasConfirmadas] = useState<any[]>([]);
  const [selectedModuloCosecha, setSelectedModuloCosecha] = useState<number>(3);

  const currentSiembrasAceptadas = [
    ...(lilaceasAceptadas ? [LILACEAS_ACEPTADA] : []),
    ...SIEMBRAS_ACEPTADAS,
  ].filter((familia) => !confirmadas.includes(familia.id));

  const familiaSeleccionada = [LILACEAS_ACEPTADA, ...SIEMBRAS_ACEPTADAS].find(
    (f) => f.id === selectedFamiliaId,
  );

  const pendientesIdsPreexistentes = SIEMBRAS_PENDIENTES.map((p) => p.id);
  const nuevasPendientes = Array.from(familiaToModulo.entries())
    .filter(([fId, _]) => !pendientesIdsPreexistentes.includes(fId))
    .map(([fId, mId]) => {
      const f = [LILACEAS_ACEPTADA, ...SIEMBRAS_ACEPTADAS].find(
        (x) => x.id === fId,
      );
      const cultivos = configuredModulos.get(mId) || [];
      return {
        id: f?.id || fId,
        nombre: f?.nombre || fId,
        emoji: f?.emoji || "🌱",
        bg: f?.bg || "#f3f4f6",
        info: `Módulo ${mId} · Desde Marzo 2026`,
        cultivos,
      };
    });

  const currentSiembrasPendientes = [
    ...SIEMBRAS_PENDIENTES,
    ...nuevasPendientes,
  ].filter((familia) => !confirmadas.includes(familia.id));

  const pendingSiembraSeleccionada = currentSiembrasPendientes.find(
    (s) => s.id === selectedFamiliaId,
  );

  const currentSiembrasEnCurso = [
    {
      id: "hojas",
      nombre: "Hortalizas de hoja",
      emoji: "🥬",
      bg: "#dcfce7",
      info: "Cosecha estimada: 15 de Junio 2026",
    },
    ...confirmadas.map((cId) => {
      const f =
        [LILACEAS_ACEPTADA, ...SIEMBRAS_ACEPTADAS].find((x) => x.id === cId) ||
        SIEMBRAS_PENDIENTES.find((x) => x.id === cId);
      return {
        id: cId,
        nombre: f?.nombre || cId,
        emoji: f?.emoji || "🌱",
        bg: f?.bg || "#f3f4f6",
        info: "Cosecha estimada: Octubre 2026",
      };
    }),
  ];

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
    else if (id === "familias") setScreen("familias-list");
    else if (id === "siembras-en-curso") setScreen("siembras-en-curso");
    else if (id === "reportes") setScreen("reportes-list");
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
            notificacionesCount={
              (hasNotification ? 1 : 0) + (hasHarvestNotification ? 1 : 0)
            }
          />
        );

      case "notifications":
        return (
          <NotificationsScreen
            hasNotification={hasNotification}
            hasHarvestNotification={hasHarvestNotification}
            onVerSiembraCosecha={() => {
              setSelectedFamiliaId("tuberculos");
              setSelectedModuloCosecha(2);
              setScreen("cosecha-detalle");
            }}
            onVerFamilia={() => {
              setSelectedFamiliaId("lilaceas");
              setFamiliaSource("notifications");
              setScreen("familia-info");
            }}
            onAceptar={() => {
              setLilaceasAceptadas(true);
              setScreen("siembras-aceptadas");
            }}
            onRechazar={() => {
              setLilaceasRechazadas(true);
              goHome();
            }}
            onClose={goHome}
          />
        );

      case "familia-info":
        return (
          <FamiliaInfoScreen
            readOnly={familiaSource !== "notifications"}
            familia={[
              LILACEAS_ACEPTADA,
              {
                id: "tuberculos",
                nombre: "Tubérculos",
                emoji: "🥔",
                bg: "#fef3c7",
                info: "Desde Abril 2026 hasta Agosto 2026",
              },
              {
                id: "leguminosas",
                nombre: "Leguminosas",
                emoji: "🫘",
                bg: "#dcfce7",
                info: "Desde Mayo 2026 hasta Septiembre 2026",
              },
            ].find((f) => f.id === selectedFamiliaId)}
            onVerCultivo={(id) => {
              setSelectedCultivo(id);
              setScreen("cultivo-detalle");
            }}
            onAceptar={() => {
              setLilaceasAceptadas(true);
              setScreen("siembras-aceptadas");
            }}
            onRechazar={() => {
              setLilaceasRechazadas(true);
              goHome();
            }}
            onBack={() => setScreen(familiaSource)}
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
            siembras={currentSiembrasAceptadas}
            onSolicitud={(id) => {
              setSelectedFamiliaId(id);
              setScreen("seleccionar-modulo");
            }}
            onBack={goHome}
          />
        );

      case "seleccionar-modulo":
        return (
          <SeleccionarModuloScreen
            familia={familiaSeleccionada}
            onBack={() => setScreen("siembras-aceptadas")}
            onSelect={(id) => {
              setSelectedModulo(id);
              setScreen("seleccionar-cultivos");
            }}
            configuredModulos={configuredModulos}
            familiaToModulo={familiaToModulo}
          />
        );

      case "seleccionar-cultivos":
        return (
          <SeleccionarCultivosScreen
            moduloId={selectedModulo}
            familia={familiaSeleccionada}
            initialCultivos={configuredModulos.get(selectedModulo) ?? []}
            onBack={() => setScreen("seleccionar-modulo")}
            onSave={(cultivos) => {
              setConfiguredModulos((prev) =>
                new Map(prev).set(selectedModulo, cultivos),
              );
              setFamiliaToModulo((prev) =>
                new Map(prev).set(selectedFamiliaId, selectedModulo),
              );
              setTimeout(goHome, 1200);
            }}
          />
        );

      case "siembras-pendientes-screen":
        return (
          <SiembrasPendientesScreen
            siembras={currentSiembrasPendientes}
            onSiembraSelect={(id) => {
              setSelectedFamiliaId(id);
              setScreen("confirmar-siembra");
            }}
            onBack={goHome}
          />
        );

      case "confirmar-siembra":
        return (
          <ConfirmarSiembraScreen
            siembra={pendingSiembraSeleccionada}
            onConfirmar={() => {
              if (pendingSiembraSeleccionada) {
                setConfirmadas((prev) => [
                  ...prev,
                  pendingSiembraSeleccionada.id,
                ]);
              }
              setSuccess(true);
            }}
            onBack={() => setScreen("siembras-pendientes-screen")}
          />
        );

      case "cosecha-detalle":
        return (
          <CosechaDetalleScreen
            moduloId={selectedModuloCosecha}
            familia={familiaSeleccionada ?? LILACEAS_ACEPTADA}
            onBack={() => setScreen("notifications")}
            onModuloSelect={(modId) => {
              setSelectedModuloCosecha(modId);
              setScreen("cosecha-modulo-cultivos");
            }}
            onConfirmar={(date) => {
              setHasHarvestNotification(false);
              setSuccess(true);
            }}
          />
        );

      case "cosecha-modulo-cultivos":
        return (
          <CosechaModuloCultivosScreen
            moduloId={selectedModuloCosecha}
            familia={familiaSeleccionada ?? LILACEAS_ACEPTADA}
            harvestData={harvestData[selectedModuloCosecha] || {}}
            onBack={() => setScreen("cosecha-detalle")}
            onSaveHarvest={(data) => {
              setHarvestData((prev) => ({
                ...prev,
                [selectedModuloCosecha]: data,
              }));
              setScreen("cosecha-detalle");
            }}
          />
        );

      case "familias-list":
        return (
          <FamiliasListScreen
            onFamiliaSelect={(id) => {
              setSelectedFamiliaId(id);
              setFamiliaSource("familias-list");
              setScreen("familia-info");
            }}
            onBack={goHome}
          />
        );

      case "siembras-en-curso":
        return (
          <SiembrasEnCursoScreen
            siembras={currentSiembrasEnCurso}
            onBack={goHome}
          />
        );

      case "reportes-list":
        return (
          <ReportesListScreen
            onVerReporte={(id) => {
              setSelectedFamiliaId(id);
              setScreen("reporte-detalle");
            }}
            onBack={goHome}
          />
        );

      case "reporte-detalle":
        return (
          <ReporteDetalleScreen
            familiaId={selectedFamiliaId}
            cosechasConfirmadas={cosechasConfirmadas}
            onBack={() => setScreen("reportes-list")}
          />
        );

      case "cosecha-detalle":
        return (
          <CosechaDetalleScreen
            moduloId={selectedModuloCosecha}
            familia={familiaSeleccionada ?? LILACEAS_ACEPTADA}
            onBack={() => setScreen("notifications")}
            onModuloSelect={(modId) => {
              setSelectedModuloCosecha(modId);
              setScreen("cosecha-modulo-cultivos");
            }}
            onConfirmar={(date) => {
              const crops = harvestData[selectedModuloCosecha];
              if (crops && Object.keys(crops).length > 0) {
                setCosechasConfirmadas((prev) => [
                  ...prev,
                  { date, moduloId: selectedModuloCosecha, crops },
                ]);
              }
              setHasHarvestNotification(false);
              setSuccess(true);
            }}
          />
        );

      case "cosecha-modulo-cultivos":
        return (
          <CosechaModuloCultivosScreen
            moduloId={selectedModuloCosecha}
            familia={familiaSeleccionada ?? LILACEAS_ACEPTADA}
            harvestData={harvestData[selectedModuloCosecha] || {}}
            onBack={() => setScreen("cosecha-detalle")}
            onSaveHarvest={(data) => {
              setHarvestData((prev) => ({
                ...prev,
                [selectedModuloCosecha]: data,
              }));
              setScreen("cosecha-detalle");
            }}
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

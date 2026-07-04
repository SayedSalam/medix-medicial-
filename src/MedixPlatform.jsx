import React, { useState, useMemo } from "react";
import {
  LayoutDashboard, Stethoscope, Users, CalendarDays, Ambulance, FlaskConical,
  Pill, CreditCard, UserCog, BarChart3, Settings, Search, Bell, Menu,
  Moon, Sun, Languages, ChevronRight, Plus, Filter, MoreVertical, Phone,
  Mail, MapPin, Activity, TrendingUp, TrendingDown, Clock, CheckCircle2,
  AlertTriangle, Heart, FileText, ChevronLeft, X, Star, Calendar, DollarSign,
} from "lucide-react";
import {
  ResponsiveContainer, LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from "recharts";

/* ───────────────────────── Brand tokens ───────────────────────── */
const BRAND = {
  blue: "#0EA5E9",
  green: "#10B981",
  available: "#22C55E",
  emergency: "#EF4444",
  waiting: "#F59E0B",
  completed: "#3B82F6",
};

/* MEDIX logo mark — medical cross + heartbeat in a soft geometric tile */
function Logo({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <rect width="48" height="48" rx="13" fill={BRAND.blue} />
      <rect width="48" height="48" rx="13" fill="url(#mg)" />
      <defs>
        <linearGradient id="mg" x1="0" y1="0" x2="48" y2="48">
          <stop stopColor="#38BDF8" />
          <stop offset="1" stopColor="#0EA5E9" />
        </linearGradient>
      </defs>
      <path d="M8 27h6l3-7 4 12 4-16 3 11h12" stroke="#fff" strokeWidth="2.4"
        strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <g transform="translate(31 9)">
        <rect x="3" y="0" width="4" height="10" rx="1.4" fill={BRAND.green} />
        <rect x="0" y="3" width="10" height="4" rx="1.4" fill={BRAND.green} />
      </g>
    </svg>
  );
}

/* ───────────────────────── Mock data ───────────────────────── */
const KPIS = [
  { label: "Total Patients", value: "12,480", sub: "Patients", icon: Users, trend: 8.2, up: true, color: BRAND.blue },
  { label: "Today's Appointments", value: "324", sub: "Scheduled", icon: CalendarDays, trend: 3.1, up: true, color: BRAND.completed },
  { label: "Doctors Available", value: "84", sub: "On duty", icon: Stethoscope, trend: 1.4, up: true, color: BRAND.green },
  { label: "Emergency Cases", value: "17", sub: "Active now", icon: Ambulance, trend: 5.0, up: false, color: BRAND.emergency },
  { label: "Monthly Revenue", value: "$2.4M", sub: "This month", icon: DollarSign, trend: 12.6, up: true, color: "#8B5CF6" },
  { label: "Patient Satisfaction", value: "96%", sub: "NPS index", icon: Heart, trend: 2.0, up: true, color: BRAND.waiting },
];

const GROWTH = [
  { m: "Jan", p: 8200, a: 6100 }, { m: "Feb", p: 8900, a: 6700 },
  { m: "Mar", p: 9600, a: 7200 }, { m: "Apr", p: 10200, a: 7800 },
  { m: "May", p: 11100, a: 8400 }, { m: "Jun", p: 12480, a: 9100 },
];
const DEPTS = [
  { name: "Cardiology", value: 28, color: BRAND.blue },
  { name: "Pediatrics", value: 22, color: BRAND.green },
  { name: "Orthopedics", value: 18, color: BRAND.completed },
  { name: "Neurology", value: 16, color: "#8B5CF6" },
  { name: "Oncology", value: 16, color: BRAND.waiting },
];
const TRENDS = [
  { d: "Mon", booked: 280, done: 240 }, { d: "Tue", booked: 320, done: 300 },
  { d: "Wed", booked: 300, done: 270 }, { d: "Thu", booked: 360, done: 330 },
  { d: "Fri", booked: 324, done: 290 }, { d: "Sat", booked: 180, done: 160 },
];
const REVENUE = GROWTH.map((g, i) => ({ m: g.m, r: 1.6 + i * 0.16 }));

const DOCTORS = [
  { id: 1, name: "Dr. Sara Al-Otaibi", spec: "Cardiology", dept: "Cardiac Unit", exp: "14 yrs", status: "Available", rating: 4.9 },
  { id: 2, name: "Dr. Khalid Mansour", spec: "Neurology", dept: "Neuro Center", exp: "11 yrs", status: "In Surgery", rating: 4.8 },
  { id: 3, name: "Dr. Layla Ahmed", spec: "Pediatrics", dept: "Children's Wing", exp: "9 yrs", status: "Available", rating: 4.7 },
  { id: 4, name: "Dr. Omar Farouk", spec: "Orthopedics", dept: "Ortho Dept", exp: "16 yrs", status: "On Leave", rating: 4.6 },
  { id: 5, name: "Dr. Nour Hassan", spec: "Oncology", dept: "Oncology Center", exp: "12 yrs", status: "Available", rating: 4.9 },
  { id: 6, name: "Dr. Ziad Karam", spec: "Cardiology", dept: "Cardiac Unit", exp: "7 yrs", status: "With Patient", rating: 4.5 },
];

const PATIENTS = [
  { id: "P-10293", name: "Ahmed Mahmoud", age: 42, gender: "Male", phone: "0590 035 367", cond: "Hypertension", last: "Jun 18, 2026", risk: "Medium" },
  { id: "P-10294", name: "Mariam Saleh", age: 31, gender: "Female", phone: "0551 220 118", cond: "Diabetes T2", last: "Jun 21, 2026", risk: "Low" },
  { id: "P-10295", name: "Yousef Adel", age: 58, gender: "Male", phone: "0533 770 902", cond: "Cardiac arrhythmia", last: "Jun 24, 2026", risk: "High" },
  { id: "P-10296", name: "Hala Nabil", age: 27, gender: "Female", phone: "0567 311 540", cond: "Asthma", last: "Jun 12, 2026", risk: "Low" },
];

const SCHEDULE = [
  { t: "09:00", patient: "Ahmed Mahmoud", doc: "Dr. Sara Al-Otaibi", type: "Follow-up", status: "Completed" },
  { t: "09:30", patient: "Mariam Saleh", doc: "Dr. Layla Ahmed", type: "Consultation", status: "In Progress" },
  { t: "10:15", patient: "Yousef Adel", doc: "Dr. Khalid Mansour", type: "Check-up", status: "Waiting" },
  { t: "11:00", patient: "Hala Nabil", doc: "Dr. Nour Hassan", type: "Screening", status: "Scheduled" },
  { t: "11:45", patient: "Rami Tarek", doc: "Dr. Ziad Karam", type: "Follow-up", status: "Scheduled" },
];

const EMERGENCY = [
  { id: "E-441", patient: "Unknown — Bay 3", triage: "Critical", complaint: "Cardiac arrest", doc: "Dr. Sara Al-Otaibi", room: "ER-1", t: "2m ago" },
  { id: "E-442", patient: "Fatima Z.", triage: "Waiting", complaint: "Severe abdominal pain", doc: "Unassigned", room: "—", t: "9m ago" },
  { id: "E-443", patient: "Tariq M.", triage: "Stable", complaint: "Laceration, left arm", doc: "Dr. Omar Farouk", room: "ER-4", t: "18m ago" },
  { id: "E-444", patient: "Lina K.", triage: "Critical", complaint: "Respiratory distress", doc: "Dr. Khalid Mansour", room: "ER-2", t: "21m ago" },
];

const LABS = [
  { id: "L-882", patient: "Ahmed Mahmoud", test: "Lipid Panel", doc: "Dr. Sara Al-Otaibi", status: "Completed" },
  { id: "L-883", patient: "Mariam Saleh", test: "HbA1c", doc: "Dr. Layla Ahmed", status: "In Progress" },
  { id: "L-884", patient: "Yousef Adel", test: "ECG + Troponin", doc: "Dr. Khalid Mansour", status: "Pending" },
  { id: "L-885", patient: "Hala Nabil", test: "Spirometry", doc: "Dr. Nour Hassan", status: "Completed" },
];

const PHARMACY = [
  { name: "Atorvastatin 20mg", cat: "Cardiovascular", qty: 1240, exp: "2027-03", flag: "OK" },
  { name: "Metformin 850mg", cat: "Endocrine", qty: 86, exp: "2026-09", flag: "Low Stock" },
  { name: "Salbutamol Inhaler", cat: "Respiratory", qty: 12, exp: "2026-08", flag: "Expiring Soon" },
  { name: "Amoxicillin 500mg", cat: "Antibiotics", qty: 0, exp: "2026-12", flag: "Out of Stock" },
];

const INVOICES = [
  { id: "INV-7741", patient: "Ahmed Mahmoud", service: "Cardiac consult + ECG", total: "$340", status: "Paid" },
  { id: "INV-7742", patient: "Mariam Saleh", service: "Lab panel + visit", total: "$185", status: "Pending" },
  { id: "INV-7743", patient: "Yousef Adel", service: "ER + imaging", total: "$1,260", status: "Insurance" },
  { id: "INV-7744", patient: "Hala Nabil", service: "Pulmonary screening", total: "$220", status: "Overdue" },
];

const STAFF = [
  { name: "Dr. Sara Al-Otaibi", role: "Doctor", dept: "Cardiology", shift: "Day" },
  { name: "Noor Abdullah", role: "Nurse", dept: "Emergency", shift: "Night" },
  { name: "Mona Fathy", role: "Receptionist", dept: "Front Desk", shift: "Day" },
  { name: "sayed salam", role: "Administrator", dept: "Operations", shift: "Day" },
  { name: "Tarek Adel", role: "Accountant", dept: "Finance", shift: "Day" },
];

/* ───────────────────────── i18n ───────────────────────── */
const NAV = [
  { id: "dashboard", en: "Dashboard", ar: "لوحة التحكم", icon: LayoutDashboard },
  { id: "doctors", en: "Doctors", ar: "الأطباء", icon: Stethoscope },
  { id: "patients", en: "Patients", ar: "المرضى", icon: Users },
  { id: "appointments", en: "Appointments", ar: "المواعيد", icon: CalendarDays },
  { id: "emergency", en: "Emergency", ar: "الطوارئ", icon: Ambulance },
  { id: "laboratory", en: "Laboratory", ar: "المختبر", icon: FlaskConical },
  { id: "pharmacy", en: "Pharmacy", ar: "الصيدلية", icon: Pill },
  { id: "billing", en: "Billing", ar: "الفواتير", icon: CreditCard },
  { id: "staff", en: "Staff", ar: "الموظفون", icon: UserCog },
  { id: "reports", en: "Reports", ar: "التقارير", icon: BarChart3 },
  { id: "settings", en: "Settings", ar: "الإعدادات", icon: Settings },
];

/* ───────────────────────── Helpers ───────────────────────── */
const initials = (n) => n.replace(/^Dr\.\s*/, "").split(" ").map((x) => x[0]).slice(0, 2).join("");

function statusTone(s) {
  const map = {
    Available: BRAND.available, "On duty": BRAND.available, Completed: BRAND.completed,
    Paid: BRAND.green, "In Progress": BRAND.waiting, Waiting: BRAND.waiting,
    Pending: BRAND.waiting, Scheduled: BRAND.completed, "In Surgery": "#8B5CF6",
    "With Patient": BRAND.blue, "On Leave": "#94A3B8", Critical: BRAND.emergency,
    Stable: BRAND.available, "Out of Stock": BRAND.emergency, "Low Stock": BRAND.waiting,
    "Expiring Soon": BRAND.waiting, OK: BRAND.green, High: BRAND.emergency,
    Medium: BRAND.waiting, Low: BRAND.green, Overdue: BRAND.emergency, Insurance: "#8B5CF6",
  };
  return map[s] || BRAND.completed;
}

/* ───────────────────────── App ───────────────────────── */
export default function Medix() {
  const [dark, setDark] = useState(false);
  const [ar, setAr] = useState(false);
  const [view, setView] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [docFilter, setDocFilter] = useState("All");
  const [docQuery, setDocQuery] = useState("");
  const [activePatient, setActivePatient] = useState(null);

  const t = dark
    ? {
        app: "bg-slate-900", panel: "bg-slate-800 border-slate-700",
        panel2: "bg-slate-900 border-slate-700", text: "text-slate-100",
        sub: "text-slate-400", faint: "text-slate-500", line: "border-slate-700",
        hover: "hover:bg-slate-700/60", input: "bg-slate-900 border-slate-700 text-slate-100",
        chip: "bg-slate-700/50", grid: "#1E293B",
      }
    : {
        app: "bg-slate-50", panel: "bg-white border-slate-200",
        panel2: "bg-slate-50 border-slate-200", text: "text-slate-900",
        sub: "text-slate-500", faint: "text-slate-400", line: "border-slate-200",
        hover: "hover:bg-slate-100", input: "bg-white border-slate-200 text-slate-900",
        chip: "bg-slate-100", grid: "#E2E8F0",
      };

  const dir = ar ? "rtl" : "ltr";
  const L = (n) => (ar ? n.ar : n.en);
  const filteredDocs = useMemo(
    () =>
      DOCTORS.filter(
        (d) =>
          (docFilter === "All" || d.spec === docFilter) &&
          d.name.toLowerCase().includes(docQuery.toLowerCase())
      ),
    [docFilter, docQuery]
  );

  return (
    <div dir={dir} className={`${t.app} ${t.text} min-h-screen w-full flex`}
      style={{ fontFamily: ar ? "'Cairo',sans-serif" : "'Inter',system-ui,sans-serif" }}>

      {/* mobile overlay */}
      {mobileNav && (
        <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={() => setMobileNav(false)} />
      )}

      {/* ── Sidebar ── */}
      <aside className={`${t.panel} border-e ${collapsed ? "w-[76px]" : "w-64"} hidden lg:flex
        flex-col shrink-0 transition-all duration-300 sticky top-0 h-screen z-20`}>
        <SidebarInner {...{ t, collapsed, view, setView, L, dark, BRAND }} />
        <button onClick={() => setCollapsed((c) => !c)}
          className={`m-3 mt-auto flex items-center justify-center gap-2 rounded-xl py-2 ${t.chip} ${t.sub} text-sm`}>
          {collapsed ? <ChevronRight size={16} /> : (<><ChevronLeft size={16} />{ar ? "طي" : "Collapse"}</>)}
        </button>
      </aside>

      {/* mobile drawer */}
      <aside className={`${t.panel} border-e w-64 flex flex-col shrink-0 fixed top-0 h-screen z-40 lg:hidden
        transition-transform duration-300 ${mobileNav ? "translate-x-0" : ar ? "translate-x-full" : "-translate-x-full"}`}
        style={ar ? { right: 0 } : { left: 0 }}>
        <SidebarInner {...{ t, collapsed: false, view, setView: (v) => { setView(v); setMobileNav(false); }, L, dark, BRAND }} />
      </aside>

      {/* ── Main ── */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Topbar */}
        <header className={`${t.panel} border-b sticky top-0 z-10 px-4 sm:px-6 h-16 flex items-center gap-3`}>
          <button className={`lg:hidden ${t.sub}`} onClick={() => setMobileNav(true)}><Menu size={22} /></button>
          <div className={`flex-1 max-w-md flex items-center gap-2 rounded-xl px-3 h-10 border ${t.input}`}>
            <Search size={17} className={t.faint} />
            <input placeholder={ar ? "بحث عن مريض، طبيب، موعد..." : "Search patients, doctors, appointments…"}
              className="bg-transparent outline-none text-sm w-full" />
          </div>
          <div className="flex items-center gap-1 ms-auto">
            <IconBtn t={t} onClick={() => setAr((v) => !v)} title="Language"><Languages size={19} /></IconBtn>
            <IconBtn t={t} onClick={() => setDark((v) => !v)} title="Theme">
              {dark ? <Sun size={19} /> : <Moon size={19} />}
            </IconBtn>
            <div className="relative">
              <IconBtn t={t} title="Notifications"><Bell size={19} /></IconBtn>
              <span className="absolute top-1.5 end-1.5 w-2 h-2 rounded-full" style={{ background: BRAND.emergency }} />
            </div>
            <div className={`flex items-center gap-2 ps-2 ms-1 border-s ${t.line}`}>
              <div className="w-9 h-9 rounded-full grid place-items-center text-white text-xs font-semibold"
                style={{ background: BRAND.blue }}>sS</div>
              <div className="hidden sm:block leading-tight">
                <div className="text-sm font-semibold">Sayed Salam</div>
                <div className={`text-xs ${t.sub}`}>{ar ? "مدير عام" : "Super Admin"}</div>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="p-4 sm:p-6 space-y-6 flex-1">
          {view === "dashboard" && <Dashboard t={t} ar={ar} />}
          {view === "doctors" && (
            <Doctors {...{ t, ar, filteredDocs, docFilter, setDocFilter, docQuery, setDocQuery }} />
          )}
          {view === "patients" && <Patients t={t} ar={ar} onOpen={setActivePatient} />}
          {view === "appointments" && <Appointments t={t} ar={ar} />}
          {view === "emergency" && <Emergency t={t} ar={ar} />}
          {view === "laboratory" && <Laboratory t={t} ar={ar} />}
          {view === "pharmacy" && <Pharmacy t={t} ar={ar} />}
          {view === "billing" && <Billing t={t} ar={ar} />}
          {view === "staff" && <Staff t={t} ar={ar} />}
          {view === "reports" && <Reports t={t} ar={ar} />}
          {view === "settings" && <SettingsView {...{ t, ar, dark, setDark, setAr }} />}
        </main>
      </div>

      {/* Patient drawer */}
      {activePatient && (
        <PatientDrawer t={t} ar={ar} patient={activePatient} onClose={() => setActivePatient(null)} />
      )}
    </div>
  );
}

/* ───────────────────────── Sidebar ───────────────────────── */
function SidebarInner({ t, collapsed, view, setView, L, BRAND }) {
  return (
    <>
      <div className={`h-16 flex items-center gap-2.5 px-4 border-b ${t.line}`}>
        <Logo size={34} />
        {!collapsed && (
          <div className="leading-tight">
            <div className="font-bold tracking-tight text-[17px]">MEDIX</div>
            <div className={`text-[10px] ${t.sub} -mt-0.5`}>Healthcare Platform</div>
          </div>
        )}
      </div>
      <nav className="p-2.5 space-y-1 overflow-y-auto">
        {NAV.map((n) => {
          const active = view === n.id;
          const Icon = n.icon;
          return (
            <button key={n.id} onClick={() => setView(n.id)}
              className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors
                ${active ? "text-white" : `${t.sub} ${t.hover}`} ${collapsed ? "justify-center" : ""}`}
              style={active ? { background: BRAND.blue } : {}}>
              <Icon size={19} className="shrink-0" />
              {!collapsed && <span className="truncate">{L(n)}</span>}
            </button>
          );
        })}
      </nav>
    </>
  );
}

function IconBtn({ children, t, onClick, title }) {
  return (
    <button onClick={onClick} title={title}
      className={`w-10 h-10 grid place-items-center rounded-xl ${t.sub} ${t.hover} transition-colors`}>
      {children}
    </button>
  );
}

/* ───────────────────────── Reusable bits ───────────────────────── */
function Card({ t, children, className = "", style }) {
  return <div style={style} className={`${t.panel} border rounded-2xl ${className}`}>{children}</div>;
}
function Badge({ label }) {
  const c = statusTone(label);
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium"
      style={{ color: c, background: c + "1A" }}>
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: c }} /> {label}
    </span>
  );
}
function PageHead({ title, sub, t, action }) {
  return (
    <div className="flex items-end justify-between gap-4 flex-wrap">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        <p className={`${t.sub} text-sm mt-0.5`}>{sub}</p>
      </div>
      {action}
    </div>
  );
}
function PrimaryBtn({ children }) {
  return (
    <button className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-sm"
      style={{ background: BRAND.blue }}>{children}</button>
  );
}

/* ───────────────────────── Dashboard ───────────────────────── */
function Dashboard({ t, ar }) {
  return (
    <>
      <PageHead t={t}
        title={ar ? "نظرة عامة" : "Hospital Overview"}
        sub={ar ? "ملخص الأداء التشغيلي ليوم 27 يونيو 2026" : "Operational snapshot · Saturday, June 27 2026"}
        action={<PrimaryBtn><Plus size={16} />{ar ? "موعد جديد" : "New Appointment"}</PrimaryBtn>} />

      {/* KPI grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {KPIS.map((k) => (
          <Card t={t} key={k.label} className="p-4">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl grid place-items-center"
                style={{ background: k.color + "1A", color: k.color }}>
                <k.icon size={20} />
              </div>
              <span className="inline-flex items-center gap-0.5 text-xs font-semibold"
                style={{ color: k.up ? BRAND.green : BRAND.emergency }}>
                {k.up ? <TrendingUp size={13} /> : <TrendingDown size={13} />}{k.trend}%
              </span>
            </div>
            <div className="mt-3 text-2xl font-bold tracking-tight">{k.value}</div>
            <div className={`text-xs ${t.sub} mt-0.5`}>{k.label}</div>
          </Card>
        ))}
      </div>

      {/* charts */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <Card t={t} className="p-5 xl:col-span-2">
          <ChartHead t={t} title={ar ? "نمو المرضى" : "Patient Growth"} sub={ar ? "آخر 6 أشهر" : "Last 6 months"} />
          <div className="h-64 mt-2">
            <ResponsiveContainer>
              <LineChart data={GROWTH}>
                <CartesianGrid strokeDasharray="3 3" stroke={t.grid} vertical={false} />
                <XAxis dataKey="m" tick={{ fontSize: 12, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Line type="monotone" dataKey="p" name="Patients" stroke={BRAND.blue} strokeWidth={3} dot={false} />
                <Line type="monotone" dataKey="a" name="Appointments" stroke={BRAND.green} strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card t={t} className="p-5">
          <ChartHead t={t} title={ar ? "توزيع الأقسام" : "Department Distribution"} sub={ar ? "حسب الحالات" : "By caseload"} />
          <div className="h-48 mt-2">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={DEPTS} dataKey="value" innerRadius={48} outerRadius={72} paddingAngle={3}>
                  {DEPTS.map((d) => <Cell key={d.name} fill={d.color} />)}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-1.5 mt-2">
            {DEPTS.map((d) => (
              <div key={d.name} className="flex items-center gap-2 text-xs">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                <span className={t.sub}>{d.name}</span>
                <span className="ms-auto font-semibold">{d.value}%</span>
              </div>
            ))}
          </div>
        </Card>

        <Card t={t} className="p-5 xl:col-span-2">
          <ChartHead t={t} title={ar ? "اتجاهات المواعيد" : "Appointment Trends"} sub={ar ? "الأسبوع الحالي" : "This week"} />
          <div className="h-56 mt-2">
            <ResponsiveContainer>
              <BarChart data={TRENDS} barGap={6}>
                <CartesianGrid strokeDasharray="3 3" stroke={t.grid} vertical={false} />
                <XAxis dataKey="d" tick={{ fontSize: 12, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: t.grid + "55" }} />
                <Bar dataKey="booked" name="Booked" fill={BRAND.blue} radius={[5, 5, 0, 0]} />
                <Bar dataKey="done" name="Completed" fill={BRAND.completed} radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card t={t} className="p-5">
          <ChartHead t={t} title={ar ? "تحليل الإيرادات" : "Revenue Analysis"} sub="USD millions" />
          <div className="h-56 mt-2">
            <ResponsiveContainer>
              <AreaChart data={REVENUE}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={BRAND.green} stopOpacity={0.35} />
                    <stop offset="100%" stopColor={BRAND.green} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={t.grid} vertical={false} />
                <XAxis dataKey="m" tick={{ fontSize: 12, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="r" name="Revenue ($M)" stroke={BRAND.green} strokeWidth={3} fill="url(#rev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </>
  );
}
const tooltipStyle = { borderRadius: 12, border: "1px solid #E2E8F0", fontSize: 12, boxShadow: "0 8px 24px rgba(0,0,0,.08)" };
function ChartHead({ t, title, sub }) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h3 className="font-semibold">{title}</h3>
        <p className={`text-xs ${t.sub}`}>{sub}</p>
      </div>
      <button className={`${t.sub}`}><MoreVertical size={18} /></button>
    </div>
  );
}

/* ───────────────────────── Doctors ───────────────────────── */
function Doctors({ t, ar, filteredDocs, docFilter, setDocFilter, docQuery, setDocQuery }) {
  const specs = ["All", "Cardiology", "Neurology", "Pediatrics", "Orthopedics", "Oncology"];
  return (
    <>
      <PageHead t={t} title={ar ? "إدارة الأطباء" : "Doctors Management"}
        sub={ar ? `${filteredDocs.length} طبيب` : `${filteredDocs.length} practitioners`}
        action={<PrimaryBtn><Plus size={16} />{ar ? "إضافة طبيب" : "Add Doctor"}</PrimaryBtn>} />
      <Card t={t} className="p-4">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <div className={`flex items-center gap-2 rounded-xl px-3 h-10 border ${t.input} flex-1 min-w-[180px]`}>
            <Search size={16} className={t.faint} />
            <input value={docQuery} onChange={(e) => setDocQuery(e.target.value)}
              placeholder={ar ? "بحث بالاسم" : "Search by name"} className="bg-transparent outline-none text-sm w-full" />
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            {specs.map((s) => (
              <button key={s} onClick={() => setDocFilter(s)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors
                  ${docFilter === s ? "text-white border-transparent" : `${t.sub} ${t.line} ${t.hover}`}`}
                style={docFilter === s ? { background: BRAND.blue } : {}}>{s}</button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className={`text-xs ${t.sub} text-start`}>
                {["Doctor", "Specialty", "Department", "Experience", "Rating", "Status", ""].map((h) => (
                  <th key={h} className="font-medium py-2 px-3 text-start whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredDocs.map((d) => (
                <tr key={d.id} className={`border-t ${t.line} ${t.hover}`}>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full grid place-items-center text-white text-xs font-semibold"
                        style={{ background: BRAND.blue }}>{initials(d.name)}</div>
                      <span className="font-medium whitespace-nowrap">{d.name}</span>
                    </div>
                  </td>
                  <td className="px-3">{d.spec}</td>
                  <td className={`px-3 ${t.sub}`}>{d.dept}</td>
                  <td className="px-3">{d.exp}</td>
                  <td className="px-3">
                    <span className="inline-flex items-center gap-1"><Star size={14} fill={BRAND.waiting} stroke={BRAND.waiting} />{d.rating}</span>
                  </td>
                  <td className="px-3"><Badge label={d.status} /></td>
                  <td className="px-3"><button className={t.sub}><MoreVertical size={18} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}

/* ───────────────────────── Patients ───────────────────────── */
function Patients({ t, ar, onOpen }) {
  return (
    <>
      <PageHead t={t} title={ar ? "سجلات المرضى" : "Patient Records"}
        sub={ar ? "12,480 مريض مسجّل" : "12,480 registered patients"}
        action={<PrimaryBtn><Plus size={16} />{ar ? "تسجيل مريض" : "Register Patient"}</PrimaryBtn>} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {PATIENTS.map((p) => (
          <Card t={t} key={p.id} className="p-4 cursor-pointer transition-shadow hover:shadow-lg" >
            <div className="flex items-start gap-3" onClick={() => onOpen(p)}>
              <div className="w-12 h-12 rounded-2xl grid place-items-center text-white font-semibold shrink-0"
                style={{ background: BRAND.green }}>{p.name.split(" ").map((x) => x[0]).join("")}</div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold truncate">{p.name}</h3>
                  <Badge label={p.risk} />
                </div>
                <p className={`text-xs ${t.sub} mt-0.5`}>{p.id} · {p.age} · {p.gender}</p>
                <div className={`mt-3 grid grid-cols-2 gap-2 text-xs ${t.sub}`}>
                  <span className="inline-flex items-center gap-1.5"><Activity size={13} />{p.cond}</span>
                  <span className="inline-flex items-center gap-1.5"><Clock size={13} />{p.last}</span>
                  <span className="inline-flex items-center gap-1.5"><Phone size={13} />{p.phone}</span>
                  <span className="inline-flex items-center gap-1.5 font-medium" style={{ color: BRAND.blue }}>
                    {ar ? "عرض الملف" : "View profile"}<ChevronRight size={13} /></span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}

function PatientDrawer({ t, ar, patient, onClose }) {
  const [tab, setTab] = useState("info");
  const tabs = [
    { id: "info", en: "Information", ar: "البيانات" },
    { id: "history", en: "Medical History", ar: "التاريخ المرضي" },
    { id: "docs", en: "Documents", ar: "المستندات" },
    { id: "visits", en: "Visits", ar: "الزيارات" },
  ];
  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/40" onClick={onClose} />
      <div className={`${t.panel} border-s fixed top-0 ${ar ? "left-0" : "right-0"} h-screen w-full max-w-md z-50
        flex flex-col`}>
        <div className={`p-5 border-b ${t.line} flex items-start gap-3`}>
          <div className="w-14 h-14 rounded-2xl grid place-items-center text-white text-lg font-semibold"
            style={{ background: BRAND.green }}>{patient.name.split(" ").map((x) => x[0]).join("")}</div>
          <div className="flex-1">
            <h2 className="text-lg font-bold">{patient.name}</h2>
            <p className={`text-xs ${t.sub}`}>{patient.id} · {patient.age} · {patient.gender}</p>
          </div>
          <button onClick={onClose} className={t.sub}><X size={22} /></button>
        </div>
        <div className={`flex gap-1 px-3 border-b ${t.line} overflow-x-auto`}>
          {tabs.map((tb) => (
            <button key={tb.id} onClick={() => setTab(tb.id)}
              className={`px-3 py-3 text-sm font-medium whitespace-nowrap border-b-2 -mb-px transition-colors
                ${tab === tb.id ? "" : `${t.sub} border-transparent`}`}
              style={tab === tb.id ? { color: BRAND.blue, borderColor: BRAND.blue } : {}}>
              {ar ? tb.ar : tb.en}
            </button>
          ))}
        </div>
        <div className="p-5 overflow-y-auto space-y-4 text-sm">
          {tab === "info" && (
            <div className="space-y-3">
              <Field t={t} label={ar ? "الهاتف" : "Phone"} value={patient.phone} icon={Phone} />
              <Field t={t} label="Email" value="patient@medix.health" icon={Mail} />
              <Field t={t} label={ar ? "العنوان" : "Address"} value="Riyadh, Saudi Arabia" icon={MapPin} />
              <Field t={t} label={ar ? "الحالة الأساسية" : "Primary condition"} value={patient.cond} icon={Activity} />
            </div>
          )}
          {tab === "history" && (
            <ul className="space-y-2">
              {["Previous: Hypertension (2023)", "Surgery: Appendectomy (2019)", "Allergy: Penicillin", "Family history: Cardiac"].map((x) => (
                <li key={x} className={`flex items-center gap-2 rounded-xl px-3 py-2.5 ${t.chip}`}>
                  <CheckCircle2 size={16} style={{ color: BRAND.green }} />{x}</li>
              ))}
            </ul>
          )}
          {tab === "docs" && (
            <div className="space-y-2">
              {["Lab report — Lipid panel.pdf", "Prescription — Jun 2026.pdf", "Chest X-ray scan.png"].map((d) => (
                <div key={d} className={`flex items-center gap-3 rounded-xl px-3 py-3 border ${t.line}`}>
                  <FileText size={18} style={{ color: BRAND.blue }} /><span className="flex-1 truncate">{d}</span>
                  <ChevronRight size={16} className={t.sub} /></div>
              ))}
            </div>
          )}
          {tab === "visits" && (
            <div className="relative ps-5">
              <div className="absolute top-1 bottom-1 start-1.5 w-px" style={{ background: BRAND.blue + "55" }} />
              {[["Jun 18, 2026", "Cardiology follow-up"], ["May 02, 2026", "Routine check-up"], ["Mar 10, 2026", "ER — chest pain"]].map(([d, x]) => (
                <div key={d} className="relative pb-5">
                  <span className="absolute -start-[18px] top-1 w-3 h-3 rounded-full" style={{ background: BRAND.blue }} />
                  <div className="text-xs font-semibold" style={{ color: BRAND.blue }}>{d}</div>
                  <div className={t.sub}>{x}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
function Field({ t, label, value, icon: Icon }) {
  return (
    <div className={`flex items-center gap-3 rounded-xl px-3 py-2.5 border ${t.line}`}>
      <Icon size={17} className={t.sub} />
      <div><div className={`text-xs ${t.sub}`}>{label}</div><div className="font-medium">{value}</div></div>
    </div>
  );
}

/* ───────────────────────── Appointments ───────────────────────── */
function Appointments({ t, ar }) {
  const [vmode, setVmode] = useState("Daily");
  return (
    <>
      <PageHead t={t} title={ar ? "نظام المواعيد" : "Appointment System"}
        sub={ar ? "الجدول اليومي · 27 يونيو" : "Daily schedule · June 27"}
        action={<PrimaryBtn><Plus size={16} />{ar ? "حجز موعد" : "Book Appointment"}</PrimaryBtn>} />
      <div className="flex gap-1.5">
        {["Daily", "Weekly", "Monthly"].map((m) => (
          <button key={m} onClick={() => setVmode(m)}
            className={`px-4 py-2 rounded-xl text-sm font-medium border transition-colors
              ${vmode === m ? "text-white border-transparent" : `${t.sub} ${t.line} ${t.hover}`}`}
            style={vmode === m ? { background: BRAND.blue } : {}}>{m}</button>
        ))}
      </div>
      <Card t={t} className="divide-y" >
        {SCHEDULE.map((s) => (
          <div key={s.t} className={`flex items-center gap-4 p-4 ${t.line} border-t first:border-t-0`}>
            <div className="text-center w-14 shrink-0">
              <div className="text-sm font-bold">{s.t}</div>
              <div className={`text-[10px] ${t.sub}`}>30 min</div>
            </div>
            <div className="w-1 h-10 rounded-full" style={{ background: statusTone(s.status) }} />
            <div className="flex-1 min-w-0">
              <div className="font-medium truncate">{s.patient}</div>
              <div className={`text-xs ${t.sub} truncate`}>{s.doc} · {s.type}</div>
            </div>
            <Badge label={s.status} />
          </div>
        ))}
      </Card>
    </>
  );
}

/* ───────────────────────── Emergency ───────────────────────── */
function Emergency({ t, ar }) {
  const stats = [
    { label: ar ? "حالات حرجة" : "Critical", n: 2, c: BRAND.emergency },
    { label: ar ? "في الانتظار" : "Waiting", n: 1, c: BRAND.waiting },
    { label: ar ? "مستقرة" : "Stable", n: 1, c: BRAND.available },
    { label: ar ? "غرف متاحة" : "Rooms free", n: 3, c: BRAND.completed },
  ];
  return (
    <>
      <PageHead t={t} title={ar ? "قسم الطوارئ" : "Emergency Department"}
        sub={ar ? "مراقبة حية للحالات" : "Live case monitoring"} />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Card t={t} key={s.label} className="p-4 flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl grid place-items-center" style={{ background: s.c + "1A", color: s.c }}>
              <AlertTriangle size={20} />
            </div>
            <div><div className="text-2xl font-bold">{s.n}</div><div className={`text-xs ${t.sub}`}>{s.label}</div></div>
          </Card>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {EMERGENCY.map((e) => (
          <Card t={t} key={e.id} className="p-4 border-s-4" style={{ borderInlineStartColor: statusTone(e.triage) }}>
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs px-2 py-0.5 rounded" style={{ background: statusTone(e.triage) + "1A", color: statusTone(e.triage) }}>{e.id}</span>
              <span className={`text-xs ${t.sub}`}>{e.t}</span>
            </div>
            <h3 className="font-semibold mt-2">{e.patient}</h3>
            <p className={`text-sm ${t.sub}`}>{e.complaint}</p>
            <div className={`flex items-center justify-between mt-3 pt-3 border-t ${t.line} text-xs`}>
              <span className={t.sub}>{e.doc}</span>
              <span className="inline-flex items-center gap-2"><Badge label={e.triage} /><span className={`${t.chip} px-2 py-1 rounded`}>{e.room}</span></span>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}

/* ───────────────────────── Laboratory ───────────────────────── */
function Laboratory({ t, ar }) {
  return (
    <>
      <PageHead t={t} title={ar ? "المختبر" : "Laboratory"} sub={ar ? "طلبات الفحوصات" : "Test requests & results"} />
      <SimpleTable t={t} cols={["Request", "Patient", "Test Type", "Doctor", "Status"]}
        rows={LABS.map((l) => [l.id, l.patient, l.test, l.doc, <Badge key={l.id} label={l.status} />])} />
    </>
  );
}

/* ───────────────────────── Pharmacy ───────────────────────── */
function Pharmacy({ t, ar }) {
  return (
    <>
      <PageHead t={t} title={ar ? "إدارة الصيدلية" : "Pharmacy Management"}
        sub={ar ? "المخزون والتنبيهات" : "Inventory & stock alerts"} />
      <SimpleTable t={t} cols={["Medicine", "Category", "Quantity", "Expiry", "Alert"]}
        rows={PHARMACY.map((p) => [p.name, p.cat, p.qty, p.exp, <Badge key={p.name} label={p.flag} />])} />
    </>
  );
}

/* ───────────────────────── Billing ───────────────────────── */
function Billing({ t, ar }) {
  return (
    <>
      <PageHead t={t} title={ar ? "الفواتير والتأمين" : "Billing & Insurance"}
        sub={ar ? "فواتير المرضى والمطالبات" : "Patient invoices & claims"} />
      <SimpleTable t={t} cols={["Invoice", "Patient", "Services", "Total", "Status"]}
        rows={INVOICES.map((i) => [i.id, i.patient, i.service, <span key={i.id} className="font-semibold">{i.total}</span>, <Badge key={i.id + "s"} label={i.status} />])} />
    </>
  );
}

/* ───────────────────────── Staff ───────────────────────── */
function Staff({ t, ar }) {
  return (
    <>
      <PageHead t={t} title={ar ? "إدارة الموظفين" : "Staff Management"}
        sub={ar ? "الأطباء والممرضون والإداريون" : "Doctors, nurses & administrators"} />
      <SimpleTable t={t} cols={["Name", "Role", "Department", "Shift"]}
        rows={STAFF.map((s) => [
          <span key={s.name} className="inline-flex items-center gap-2">
            <span className="w-8 h-8 rounded-full grid place-items-center text-white text-xs font-semibold" style={{ background: BRAND.blue }}>{initials(s.name)}</span>{s.name}
          </span>, s.role, s.dept, s.shift])} />
    </>
  );
}

/* ───────────────────────── Reports ───────────────────────── */
function Reports({ t, ar }) {
  const cards = [
    { en: "Patient Reports", ar: "تقارير المرضى", icon: Users, c: BRAND.blue },
    { en: "Revenue Reports", ar: "تقارير الإيرادات", icon: DollarSign, c: BRAND.green },
    { en: "Doctor Performance", ar: "أداء الأطباء", icon: Stethoscope, c: "#8B5CF6" },
    { en: "Appointment Analytics", ar: "تحليل المواعيد", icon: Calendar, c: BRAND.completed },
  ];
  return (
    <>
      <PageHead t={t} title={ar ? "التقارير والتحليلات" : "Reports & Analytics"}
        sub={ar ? "إنشاء وتصدير التقارير" : "Generate & export reports"} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {cards.map((c) => (
          <Card t={t} key={c.en} className="p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl grid place-items-center" style={{ background: c.c + "1A", color: c.c }}>
              <c.icon size={22} />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">{ar ? c.ar : c.en}</h3>
              <p className={`text-xs ${t.sub}`}>{ar ? "PDF · Excel" : "Export as PDF or Excel"}</p>
            </div>
            <ChevronRight size={18} className={t.sub} />
          </Card>
        ))}
      </div>
    </>
  );
}

/* ───────────────────────── Settings ───────────────────────── */
function SettingsView({ t, ar, dark, setDark, setAr }) {
  return (
    <>
      <PageHead t={t} title={ar ? "الإعدادات" : "Settings"} sub={ar ? "تفضيلات النظام" : "System preferences"} />
      <Card t={t} className="p-5 space-y-1 max-w-2xl">
        <Toggle t={t} label={ar ? "الوضع الداكن" : "Dark mode"} sub={ar ? "تبديل المظهر" : "Switch appearance"} on={dark} set={setDark} />
        <div className={`border-t ${t.line}`} />
        <Toggle t={t} label={ar ? "العربية (RTL)" : "Arabic (RTL)"} sub={ar ? "لغة الواجهة" : "Interface language"} on={ar} set={setAr} />
        <div className={`border-t ${t.line}`} />
        <div className="flex items-center justify-between py-3">
          <div><div className="font-medium">{ar ? "ملف المستشفى" : "Hospital Profile"}</div>
            <div className={`text-xs ${t.sub}`}>MEDIX General Hospital · Riyadh</div></div>
          <button className={`text-sm font-medium`} style={{ color: BRAND.blue }}>{ar ? "تعديل" : "Edit"}</button>
        </div>
      </Card>
    </>
  );
}
function Toggle({ t, label, sub, on, set }) {
  return (
    <div className="flex items-center justify-between py-3">
      <div><div className="font-medium">{label}</div><div className={`text-xs ${t.sub}`}>{sub}</div></div>
      <button onClick={() => set((v) => !v)} className="w-12 h-7 rounded-full p-0.5 transition-colors"
        style={{ background: on ? BRAND.blue : "#CBD5E1" }}>
        <span className={`block w-6 h-6 rounded-full bg-white transition-transform ${on ? "translate-x-5" : ""}`} />
      </button>
    </div>
  );
}

/* ───────────────────────── Simple table ───────────────────────── */
function SimpleTable({ t, cols, rows }) {
  return (
    <Card t={t} className="p-4 overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className={`text-xs ${t.sub}`}>
            {cols.map((c) => <th key={c} className="font-medium py-2 px-3 text-start whitespace-nowrap">{c}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={`border-t ${t.line} ${t.hover}`}>
              {r.map((cell, j) => <td key={j} className="py-3 px-3 whitespace-nowrap">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

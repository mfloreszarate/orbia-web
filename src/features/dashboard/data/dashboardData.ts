import type {
  Activity,
  Appointment,
  Metric,
  NavItem,
  TimelineEntry,
  UserProfile,
} from "../../../shared/types/dashboard";

export const currentUser: UserProfile = {
  name: "Dra. Sofia Gomez",
  specialty: "Ginecologa",
  avatarUrl:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCpIXttJZk5uOEBa3sbPEIKurhGN9sZ1hVEp2l1LTE57zZEqSFGuXekWDc3Pkad8PmBqOtQH4pSqq8w2dq0eHfwXSz2Kap6EpH33cohYpsVY1A6l6wmssu0lp73Lcpg1kOqrZBRyrAeAW2pgoVZG7MqAOrORIVhDc0XBcXEWqiKPmTRyflYog-6sgotsvLgtseYBLG0knbf-Rg-qnn0k5NzD1WVO6mB1Om2JPva9Ch-WiEBZk73tBJT2dgYRU_UFJdsEahIieVe15Y",
};

export const navItems: NavItem[] = [
  { label: "Dashboard", icon: "dashboard", href: "/" },
  { label: "Agenda", icon: "calendar_today", href: "/agenda" },
  { label: "Pacientes", icon: "group", href: "#" },
  { label: "Profesionales", icon: "person_pin", href: "#" },
  { label: "Servicios", icon: "medical_services", href: "#" },
  { label: "Reportes", icon: "bar_chart", href: "#" },
  { label: "Facturacion", icon: "receipt_long", href: "#" },
  { label: "Configuracion", icon: "settings", href: "#" },
];

export const metrics: Metric[] = [
  {
    id: "today",
    label: "Turnos hoy",
    value: "24",
    icon: "calendar_today",
    tone: "indigo",
    trend: { direction: "up", value: "12%", label: "vs ayer" },
  },
  {
    id: "pending",
    label: "Pendientes",
    value: "8",
    icon: "schedule",
    tone: "emerald",
    trend: { direction: "down", value: "5%", label: "vs ayer" },
  },
  {
    id: "confirmed",
    label: "Confirmados",
    value: "16",
    icon: "person",
    tone: "amber",
    trend: { direction: "up", value: "8%", label: "vs ayer" },
  },
  {
    id: "cancelled",
    label: "Cancelados",
    value: "3",
    icon: "cancel",
    tone: "rose",
    trend: { direction: "down", value: "2%", label: "vs ayer" },
  },
];

export const timelineEntries: TimelineEntry[] = [
  {
    id: "juan",
    time: "09:00 AM",
    type: "appointment",
    patientName: "Juan Perez",
    service: "Chequeo anual",
    icon: "medical_information",
    tone: "blue",
  },
  {
    id: "maria",
    time: "10:00 AM",
    type: "appointment",
    patientName: "Maria Lopez",
    service: "Ecografia obstetrica",
    icon: "vital_signs",
    tone: "emerald",
  },
  {
    id: "open-11",
    time: "11:00 AM",
    type: "empty",
    label: "Espacio disponible",
  },
  {
    id: "ana",
    time: "12:00 PM",
    type: "appointment",
    patientName: "Ana Torres",
    service: "Consulta de seguimiento",
    icon: "clinical_notes",
    tone: "amber",
  },
  {
    id: "lunch",
    time: "01:00 PM",
    type: "break",
    label: "Receso Almuerzo",
  },
];

export const upcomingAppointments: Appointment[] = [
  {
    id: "juan-perez",
    patientName: "Juan Perez",
    timeRange: "09:00 - 09:30 AM",
    status: "confirmed",
    avatarUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBSQef_gOSNQSsbzibrGA9vzvb37hsO5l2-9oMbI-zjoxnC4eyqNaVGyknwDR3AIHWx4B9btA255ma9TidPE9ztc3jAUDshes-j5ef6X-vaCnDkewwOqKvneF0OUSC9hfYhyfRq7vd1EtOhXhubxJ2FVDptYB4bGwvx27N3_x1-I6KArZglYjisc7aejeUmvzkGFlNg_NE6LM5nled3z4m_HadsC6g7lZPYfsNpq7o0UP_ADNpzi6tYs8vDKGme9da7CWeNrbpQhc8",
  },
  {
    id: "maria-lopez",
    patientName: "Maria Lopez",
    timeRange: "10:00 - 10:45 AM",
    status: "pending",
    avatarUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDL6aP0RDpDQ4FH4fon8oSxc67oBnTTsXXwxdCObgrVV0iTA0mIsVhvsYlIHPR6G2HSeZ6hQrxFoh5s9cU25ZLE2XMs01CtgrIKlZBJVb35te2F9WPbbP3U50yB9BsNoYP_LbKxHoJWtJBd4kES7_P7IVlll5mk087FsvqwtS-rY6zBb_iot4E3axX4rpKdutLnMCfjJ0VmRVG4CLzkRpGCUHYG9Tp-t25bpFxmEg_xjxIM7iQjIm0lkV5YTmIeU1ufqCRsU4yrrJs",
  },
  {
    id: "ana-torres",
    patientName: "Ana Torres",
    timeRange: "12:00 - 12:30 PM",
    status: "confirmed",
    avatarUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBV-Sq13zLDhCXoL0ayWZwfPqrEucyeNidf4o-pZ7KWrOHjShoklWPHdAessCRcBklFyShIRqqVZc03eRMPRatawLbmrrENfCbgRMx7Y260I8elWoJBll7aGed0gR_1jvtr9S1P0EwwnMXlX08HxT4DNrW0hacDA7g8K71qyt59FlQbAd-BaHKqB3zHu__1iQFLRxyBeW5_8SacqBSN69_CbsmRKr2jDyzV_YiGewee2mK9lRbZWjY55h1RZJDbY4lwFL-sQnZBh_E",
  },
  {
    id: "carlos-ruiz",
    patientName: "Carlos Ruiz",
    timeRange: "03:30 - 04:00 PM",
    status: "cancelled",
    avatarUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCgChyWq_KQ0koKJsj9ZypN1KbNVJjSsJ7vi36H-910kTVYTnjXyd-X1dfmWaqvsFqZq4ozOCHgg1pmmXZLt3Kyh-ROAK9THdGbf3qwNF2sW67d7kb00Hb101Bcyu_4etek49Hk7LNhybeRnhXHbuDEyx9ghuJ8FKHwgFhDKSPzZb4fZNfaIIEG9PlskY-ZZ4jz3UAVg0YBNG3P9m469ZltlZlWbw9uimxEDLZXfaA8EArNuaXirTG7MB6Hla7Y6HcYyLccEsUReMw",
  },
];

export const recentActivities: Activity[] = [
  {
    id: "created",
    icon: "event_available",
    text: "Nuevo turno creado para",
    highlight: "Juan Perez",
    metadata: "Hace 15 minutos - Por Recepcion Central",
    tone: "blue",
  },
  {
    id: "finished",
    icon: "task_alt",
    text: "Consulta finalizada:",
    highlight: "Maria Lopez",
    metadata: "Hace 1 hora - Historia Clinica actualizada",
    tone: "emerald",
  },
  {
    id: "reminder",
    icon: "notifications_active",
    text: "Recordatorio enviado a",
    highlight: "Ana Torres",
    metadata: "Hace 2 horas - SMS y Email confirmado",
    tone: "amber",
  },
];

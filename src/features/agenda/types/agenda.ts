export type CalendarView = "day" | "week" | "month";

export type CalendarAppointmentTone = "primary" | "secondary" | "error" | "neutral";

export type CalendarAppointmentStatus = "confirmed" | "active" | "pending" | "urgent" | "none";

export type CalendarAppointment = {
  id: string;
  hour: string;
  patientName: string;
  service: string;
  timeRange: string;
  status: CalendarAppointmentStatus;
  tone: CalendarAppointmentTone;
};

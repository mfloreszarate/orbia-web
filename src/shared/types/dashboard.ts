export type Tone = "blue" | "emerald" | "amber" | "rose" | "indigo";

export type AppointmentStatus = "confirmed" | "pending" | "cancelled";

export type NavItem = {
  label: string;
  icon: string;
  href: string;
  active?: boolean;
};

export type UserProfile = {
  name: string;
  specialty: string;
  avatarUrl: string;
};

export type Metric = {
  id: string;
  label: string;
  value: string;
  icon: string;
  tone: Tone;
  trend: {
    direction: "up" | "down";
    value: string;
    label: string;
  };
};

export type TimelineEntry =
  | {
      id: string;
      time: string;
      type: "appointment";
      patientName: string;
      service: string;
      icon: string;
      tone: Tone;
    }
  | {
      id: string;
      time: string;
      type: "empty";
      label: string;
    }
  | {
      id: string;
      time: string;
      type: "break";
      label: string;
    };

export type Appointment = {
  id: string;
  patientName: string;
  timeRange: string;
  status: AppointmentStatus;
  avatarUrl: string;
};

export type Activity = {
  id: string;
  icon: string;
  text: string;
  highlight: string;
  metadata: string;
  tone: Tone;
};

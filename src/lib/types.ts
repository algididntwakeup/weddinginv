export const ATTENDANCE_VALUES = ["hadir", "tidak_hadir", "masih_ragu"] as const;

export type Attendance = (typeof ATTENDANCE_VALUES)[number];

export function isAttendance(value: unknown): value is Attendance {
  return typeof value === "string" && (ATTENDANCE_VALUES as readonly string[]).includes(value);
}

export interface Message {
  id: string;
  name: string;
  attendance: Attendance;
  guestCount: number | null;
  message: string;
  isApproved: boolean;
  /** ISO string, supaya aman dikirim lewat JSON */
  createdAt: string;
}

/** Bentuk data yang aman ditampilkan ke publik */
export type PublicMessage = Omit<Message, "isApproved">;

export interface MessageStats {
  hadir: number;
  tidak_hadir: number;
  masih_ragu: number;
  totalMessages: number;
  totalGuests: number;
}

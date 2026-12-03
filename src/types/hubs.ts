export type SeatStatus = 'available' | 'reserved' | 'occupied';

export type SeatType = 'Ghế đơn' | 'Bàn đôi' | 'Bàn nhóm';

export type RoomId = 'homies-da-nang' | 'phong-c3' | 'phong-b2';

export interface Seat {
  id: string;
  code: string;
  roomId: RoomId;
  zone: string;
  type: SeatType;
  capacity: number;
  hasPowerOutlet: boolean;
  nearWindow: boolean;
  initialStatus: SeatStatus;
  row: number;
  col: number;
}

export interface StudyRoom {
  id: RoomId;
  name: string;
  shortName: string;
  locationLabel: string;
  description: string;
  highlights: string[];
  imageUrl: string;
  imageAlt: string;
  openHours: string;
  seats: Seat[];
}

export interface BookingRecord {
  id: string;
  roomId: RoomId;
  roomName: string;
  seatId: string;
  seatCode: string;
  seatType: SeatType;
  fullName: string;
  studentId: string;
  email: string;
  phone: string;
  date: string;
  startTime: string;
  endTime: string;
  durationHours: number;
  guests: number;
  notes?: string;
  createdAt: string;
  qrPayload: string;
}

export type ParticipationType =
  | 'Trải nghiệm dùng thử'
  | 'Cộng tác viên hỗ trợ tại phòng'
  | 'Đóng góp ý kiến';

export interface ParticipationSubmission {
  id: string;
  fullName: string;
  studentId: string;
  email: string;
  phone: string;
  participationType: ParticipationType;
  message?: string;
  createdAt: string;
}

export interface FeedbackReview {
  id: string;
  name: string;
  faculty: string;
  rating: number;
  comment: string;
  createdAt: string;
  isDemoSample: boolean;
}

export type ThemeMode = 'light' | 'dark' | 'system';

export interface AccentPreset {
  id: string;
  name: string;
  primary: string;
  accent: string;
}

export interface AppearancePreferences {
  mode: ThemeMode;
  presetId: string;
  primaryColor: string;
  accentColor: string;
  hapticsEnabled: boolean;
}

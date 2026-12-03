import { z } from 'zod';
import { AVAILABLE_TIME_SLOTS } from '../data/rooms';

export function timeToMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

export function getTodayLocalIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getMaxBookingDateIso(daysAhead = 7): string {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function isStartTimeValidForDate(dateIso: string, startTime: string): boolean {
  const todayIso = getTodayLocalIso();
  if (dateIso > todayIso) return true;
  if (dateIso < todayIso) return false;
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  // Allow slots starting at least from current half-hour window (15 mins grace)
  return timeToMinutes(startTime) >= currentMinutes - 15;
}

export function getValidEndTimes(startTime: string): string[] {
  const startMin = timeToMinutes(startTime);
  return AVAILABLE_TIME_SLOTS.filter((slot) => {
    const diff = timeToMinutes(slot) - startMin;
    return diff >= 30 && diff <= 180;
  });
}

export function createBookingSchema(maxCapacity: number) {
  return z
    .object({
      fullName: z
        .string()
        .trim()
        .min(2, 'Vui lòng nhập họ và tên đầy đủ (tối thiểu 2 ký tự).')
        .max(80, 'Họ và tên không vượt quá 80 ký tự.'),
      studentId: z
        .string()
        .trim()
        .regex(/^[A-Za-z0-9]{6,12}$/, 'Mã sinh viên (MSSV) gồm 6–12 ký tự chữ hoặc số (VD: 23040123).'),
      email: z
        .string()
        .trim()
        .toLowerCase()
        .email('Địa chỉ email không đúng định dạng.')
        .refine(
          (val) => val.endsWith('@vnu.edu.vn'),
          'Vui lòng sử dụng email sinh viên ULIS/ĐHQGHN (@vnu.edu.vn).'
        ),
      phone: z
        .string()
        .trim()
        .regex(
          /^(0|\+84)(3|5|7|8|9)[0-9]{8}$/,
          'Số điện thoại Việt Nam chưa hợp lệ (VD: 0912345678).'
        ),
      date: z
        .string()
        .min(1, 'Vui lòng chọn ngày học.')
        .refine((val) => val >= getTodayLocalIso(), 'Không thể chọn ngày trong quá khứ.'),
      startTime: z.string().min(1, 'Vui lòng chọn giờ bắt đầu.'),
      endTime: z.string().min(1, 'Vui lòng chọn giờ kết thúc.'),
      guests: z
        .number({ error: 'Vui lòng nhập số người hợp lệ.' })
        .int('Số người phải là số nguyên.')
        .min(1, 'Số người tối thiểu là 1.')
        .max(maxCapacity, `Vị trí này hỗ trợ tối đa ${maxCapacity} người.`),
      notes: z.string().max(240, 'Ghi chú tối đa 240 ký tự.').optional(),
    })
    .superRefine((data, ctx) => {
      if (!isStartTimeValidForDate(data.date, data.startTime)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['startTime'],
          message: 'Khung giờ bắt đầu đã qua so với thời điểm hiện tại.',
        });
      }
      const startMin = timeToMinutes(data.startTime);
      const endMin = timeToMinutes(data.endTime);
      const duration = endMin - startMin;
      if (duration < 30) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['endTime'],
          message: 'Giờ kết thúc phải sau giờ bắt đầu ít nhất 30 phút.',
        });
      } else if (duration > 180) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['endTime'],
          message: 'Mỗi lượt giữ chỗ giới hạn tối đa 3 giờ (180 phút).',
        });
      }
    });
}

export type BookingFormValues = z.infer<ReturnType<typeof createBookingSchema>>;

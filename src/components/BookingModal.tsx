import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { Clock, PlugZap, SunMedium, Users, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useForm } from 'react-hook-form';
import { AVAILABLE_TIME_SLOTS } from '../data/rooms';
import type { BookingRecord, Seat, StudyRoom } from '../types/hubs';
import {
  createBookingSchema,
  getMaxBookingDateIso,
  getTodayLocalIso,
  getValidEndTimes,
  isStartTimeValidForDate,
  timeToMinutes,
  type BookingFormValues,
} from '../utils/bookingValidation';
import { triggerHaptic } from '../utils/haptics';

interface BookingModalProps {
  seat: Seat | null;
  room: StudyRoom | null;
  hapticsEnabled: boolean;
  onClose: () => void;
  onConfirmBooking: (record: BookingRecord) => void;
}

function getDefaultBookingDateIso(): string {
  const todayIso = getTodayLocalIso();
  const hasSlotToday = AVAILABLE_TIME_SLOTS.slice(0, -1).some((slot) =>
    isStartTimeValidForDate(todayIso, slot)
  );
  return hasSlotToday ? todayIso : getMaxBookingDateIso(1);
}

function getDefaultTimeRange(dateIso: string): { startTime: string; endTime: string } {
  const validStarts = AVAILABLE_TIME_SLOTS.slice(0, -1).filter((slot) =>
    isStartTimeValidForDate(dateIso, slot)
  );
  const startTime = validStarts[0] || '08:00';
  const validEnds = getValidEndTimes(startTime);
  const endTime = validEnds[2] || validEnds[0] || '10:00';
  return { startTime, endTime };
}

export const BookingModal: React.FC<BookingModalProps> = ({
  seat,
  room,
  hapticsEnabled,
  onClose,
  onConfirmBooking,
}) => {
  const [submitting, setSubmitting] = useState(false);

  const todayIso = getTodayLocalIso();
  const defaultDateIso = useMemo(() => getDefaultBookingDateIso(), []);
  const maxDateIso = getMaxBookingDateIso(7);
  const defaultTimes = useMemo(() => getDefaultTimeRange(defaultDateIso), [defaultDateIso]);

  const schema = useMemo(() => createBookingSchema(seat?.capacity || 1), [seat?.capacity]);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: '',
      studentId: '',
      email: '',
      phone: '',
      date: defaultDateIso,
      startTime: defaultTimes.startTime,
      endTime: defaultTimes.endTime,
      guests: seat?.capacity && seat.capacity > 1 ? 2 : 1,
      notes: '',
    },
  });

  useEffect(() => {
    if (!seat) return;
    const d = getDefaultBookingDateIso();
    const times = getDefaultTimeRange(d);
    reset({
      fullName: '',
      studentId: '',
      email: '',
      phone: '',
      date: d,
      startTime: times.startTime,
      endTime: times.endTime,
      guests: seat.capacity > 1 ? Math.min(2, seat.capacity) : 1,
      notes: '',
    });
  }, [seat, reset]);

  useEffect(() => {
    if (!seat) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [seat, onClose]);

  const watchedDate = watch('date');
  const watchedStart = watch('startTime');
  const watchedEnd = watch('endTime');

  const validStartOptions = useMemo(() => {
    return AVAILABLE_TIME_SLOTS.slice(0, -1).filter((slot) =>
      isStartTimeValidForDate(watchedDate || todayIso, slot)
    );
  }, [watchedDate, todayIso]);

  const validEndOptions = useMemo(() => {
    return getValidEndTimes(watchedStart || '08:00');
  }, [watchedStart]);

  useEffect(() => {
    if (validStartOptions.length > 0 && !validStartOptions.includes(watchedStart)) {
      setValue('startTime', validStartOptions[0], { shouldValidate: true });
    }
  }, [validStartOptions, watchedStart, setValue]);

  useEffect(() => {
    if (validEndOptions.length > 0 && !validEndOptions.includes(watchedEnd)) {
      const preferred = validEndOptions[Math.min(2, validEndOptions.length - 1)];
      setValue('endTime', preferred, { shouldValidate: true });
    }
  }, [validEndOptions, watchedEnd, setValue]);

  const durationMinutes =
    watchedStart && watchedEnd ? timeToMinutes(watchedEnd) - timeToMinutes(watchedStart) : 0;

  const onSubmit = async (values: BookingFormValues) => {
    if (!seat || !room) return;
    setSubmitting(true);
    await new Promise((resolve) => window.setTimeout(resolve, 420));

    const randomCode = Math.random().toString(36).substring(2, 6).toUpperCase();
    const bookingId = `HUBS-${values.date.replace(/-/g, '').slice(2)}-${randomCode}`;
    const durationHours = Number(((timeToMinutes(values.endTime) - timeToMinutes(values.startTime)) / 60).toFixed(1));

    const qrPayload = JSON.stringify({
      bookingId,
      room: room.name,
      seat: seat.code,
      mssv: values.studentId.toUpperCase(),
      date: values.date,
      time: `${values.startTime}-${values.endTime}`,
      type: 'HUBS_DEMO_TICKET',
    });

    const record: BookingRecord = {
      id: bookingId,
      roomId: room.id,
      roomName: room.name,
      seatId: seat.id,
      seatCode: seat.code,
      seatType: seat.type,
      fullName: values.fullName.trim(),
      studentId: values.studentId.trim().toUpperCase(),
      email: values.email.trim().toLowerCase(),
      phone: values.phone.trim(),
      date: values.date,
      startTime: values.startTime,
      endTime: values.endTime,
      durationHours,
      guests: values.guests,
      notes: values.notes?.trim() || undefined,
      createdAt: new Date().toISOString(),
      qrPayload,
    };

    setSubmitting(false);
    triggerHaptic('success', hapticsEnabled);
    onConfirmBooking(record);
  };

  const onInvalid = () => {
    triggerHaptic('error', hapticsEnabled);
  };

  const modalContent = (
    <AnimatePresence>
      {seat && room && (
        <div
          className="fixed inset-0 z-50 flex items-end md:items-center justify-center md:p-4 no-print"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/55 backdrop-blur-xs"
          />

          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full md:max-w-xl max-h-[92vh] overflow-y-auto bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-t-3xl md:rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl"
          >
            {/* Mobile drag handle */}
            <div className="md:hidden pt-3 pb-1 flex justify-center">
              <div className="w-10 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700" />
            </div>

            <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-slate-200 dark:border-slate-800 sticky top-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md z-10">
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Bước 3 · Điền thông tin giữ chỗ ({room.name})
                </p>
                <h3 id="booking-modal-title" className="text-lg font-bold tracking-tight mt-0.5">
                  Đặt vị trí <span className="font-mono-tabular">{seat.code}</span> · {seat.type}
                </h3>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 dark:text-slate-300">
                  <span>{seat.zone}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" aria-hidden="true" />
                    Tối đa {seat.capacity} người
                  </span>
                  {seat.hasPowerOutlet && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <PlugZap className="w-3.5 h-3.5" aria-hidden="true" />
                        Có ổ cắm
                      </span>
                    </>
                  )}
                  {seat.nearWindow && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <SunMedium className="w-3.5 h-3.5" aria-hidden="true" />
                        Gần cửa sổ
                      </span>
                    </>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng biểu mẫu đặt chỗ"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit, onInvalid)} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="bk-fullName" className="block text-xs font-semibold mb-1.5">
                    Họ và tên *
                  </label>
                  <input
                    id="bk-fullName"
                    type="text"
                    placeholder="Nguyễn Văn An"
                    {...register('fullName')}
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="bk-studentId" className="block text-xs font-semibold mb-1.5">
                    Mã sinh viên (MSSV) *
                  </label>
                  <input
                    id="bk-studentId"
                    type="text"
                    placeholder="23040123"
                    {...register('studentId')}
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono-tabular"
                  />
                  {errors.studentId && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                      {errors.studentId.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="bk-email" className="block text-xs font-semibold mb-1.5">
                    Email ULIS (@vnu.edu.vn) *
                  </label>
                  <input
                    id="bk-email"
                    type="email"
                    placeholder="23040123@vnu.edu.vn"
                    {...register('email')}
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="bk-phone" className="block text-xs font-semibold mb-1.5">
                    Số điện thoại *
                  </label>
                  <input
                    id="bk-phone"
                    type="tel"
                    placeholder="0912345678"
                    {...register('phone')}
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono-tabular"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="bk-date" className="block text-xs font-semibold mb-1.5">
                    Ngày học *
                  </label>
                  <input
                    id="bk-date"
                    type="date"
                    min={todayIso}
                    max={maxDateIso}
                    {...register('date')}
                    className="w-full min-h-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono-tabular"
                  />
                  {errors.date && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                      {errors.date.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="bk-start" className="block text-xs font-semibold mb-1.5">
                    Giờ bắt đầu *
                  </label>
                  <select
                    id="bk-start"
                    {...register('startTime')}
                    disabled={validStartOptions.length === 0}
                    className="w-full min-h-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono-tabular"
                  >
                    {validStartOptions.length === 0 ? (
                      <option value="">Hết khung giờ hôm nay</option>
                    ) : (
                      validStartOptions.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))
                    )}
                  </select>
                  {errors.startTime && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                      {errors.startTime.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="bk-end" className="block text-xs font-semibold mb-1.5">
                    Giờ kết thúc *
                  </label>
                  <select
                    id="bk-end"
                    {...register('endTime')}
                    disabled={validEndOptions.length === 0}
                    className="w-full min-h-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono-tabular"
                  >
                    {validEndOptions.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                  {errors.endTime && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                      {errors.endTime.message}
                    </p>
                  )}
                </div>
              </div>

              {validStartOptions.length === 0 && (
                <p className="text-xs text-amber-600 dark:text-amber-400">
                  Các khung giờ trong ngày hôm nay đã kết thúc. Vui lòng chọn ngày học tiếp theo.
                </p>
              )}

              <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/70 text-xs text-slate-600 dark:text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  Thời lượng dự kiến:
                </span>
                <span className="font-mono-tabular font-semibold text-slate-900 dark:text-white">
                  {durationMinutes > 0
                    ? `${(durationMinutes / 60).toFixed(1).replace('.0', '')} giờ (tối đa 3 giờ)`
                    : 'Chưa hợp lệ'}
                </span>
              </div>

              {seat.capacity > 1 && (
                <div>
                  <label htmlFor="bk-guests" className="block text-xs font-semibold mb-1.5">
                    Số người tham gia (tối đa {seat.capacity} người) *
                  </label>
                  <input
                    id="bk-guests"
                    type="number"
                    min={1}
                    max={seat.capacity}
                    {...register('guests', { valueAsNumber: true })}
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono-tabular"
                  />
                  {errors.guests && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                      {errors.guests.message}
                    </p>
                  )}
                </div>
              )}

              <div>
                <label htmlFor="bk-notes" className="block text-xs font-semibold mb-1.5">
                  Ghi chú thêm (tùy chọn)
                </label>
                <textarea
                  id="bk-notes"
                  rows={2}
                  placeholder="VD: Ôn thi giữa kỳ môn Ngữ âm học..."
                  {...register('notes')}
                  className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm resize-none"
                />
                {errors.notes && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {errors.notes.message}
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-3 pb-safe">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={submitting || validStartOptions.length === 0}
                  className="min-h-[46px] px-6 py-2.5 rounded-xl text-xs font-semibold disabled:opacity-50 transition-transform active:scale-[0.98]"
                  style={{
                    backgroundColor: 'var(--hubs-primary)',
                    color: 'var(--hubs-primary-contrast)',
                  }}
                >
                  {submitting ? 'Đang tạo vé QR...' : 'Xác nhận giữ chỗ'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') return null;
  return createPortal(modalContent, document.body);
};

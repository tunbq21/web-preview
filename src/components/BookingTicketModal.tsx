import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle2, Download, Printer, RotateCcw, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { QRCodeCanvas } from 'qrcode.react';
import type { BookingRecord } from '../types/hubs';
import { triggerHaptic } from '../utils/haptics';
import { CulturalCornerOrnaments } from './CulturalMotifs';

interface BookingTicketModalProps {
  booking: BookingRecord | null;
  hapticsEnabled: boolean;
  onClose: () => void;
  onBookAnother: () => void;
}

export const BookingTicketModal: React.FC<BookingTicketModalProps> = ({
  booking,
  hapticsEnabled,
  onClose,
  onBookAnother,
}) => {
  const qrContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!booking) return;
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
  }, [booking, onClose]);

  const handleDownloadTicket = () => {
    if (!booking) return;
    triggerHaptic('light', hapticsEnabled);

    const qrCanvas = qrContainerRef.current?.querySelector('canvas');
    const canvas = document.createElement('canvas');
    canvas.width = 760;
    canvas.height = 460;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background card
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Header band
    ctx.fillStyle = '#1d4ed8';
    ctx.fillRect(0, 0, canvas.width, 84);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('HUBS — VÉ XÁC NHẬN GIỮ CHỖ HOMIES ULIS', 32, 42);
    ctx.font = '14px sans-serif';
    ctx.fillText(`Mã đặt chỗ: ${booking.id}  ·  Dự án Nhóm 41 (C4RT1S)`, 32, 66);

    // Details
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText(`${booking.roomName} · Ghế ${booking.seatCode}`, 32, 134);

    ctx.fillStyle = '#334155';
    ctx.font = '16px sans-serif';
    const lines = [
      `Sinh viên: ${booking.fullName} (${booking.studentId})`,
      `Email: ${booking.email}`,
      `Ngày học: ${booking.date}`,
      `Khung giờ: ${booking.startTime} – ${booking.endTime} (${booking.durationHours} giờ)`,
      `Loại vị trí: ${booking.seatType} · ${booking.guests} người`,
    ];
    lines.forEach((line, index) => {
      ctx.fillText(line, 32, 178 + index * 32);
    });

    // Check-in rule box
    ctx.fillStyle = '#fff7ed';
    ctx.fillRect(32, 355, 450, 70);
    ctx.strokeStyle = '#fdba74';
    ctx.strokeRect(32, 355, 450, 70);
    ctx.fillStyle = '#9a3412';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('LƯU Ý CHECK-IN:', 48, 382);
    ctx.font = '14px sans-serif';
    ctx.fillText('Vui lòng có mặt và check-in trong vòng 15 phút kể từ giờ hẹn.', 48, 406);

    if (qrCanvas) {
      ctx.drawImage(qrCanvas, 520, 125, 200, 200);
      ctx.fillStyle = '#475569';
      ctx.font = '12px monospace';
      ctx.fillText(booking.id, 545, 348);
    }

    const link = document.createElement('a');
    link.download = `ve-hubs-${booking.id}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handlePrint = () => {
    triggerHaptic('light', hapticsEnabled);
    window.print();
  };

  const modalContent = (
    <AnimatePresence>
      {booking && (
        <div
          className="fixed inset-0 z-50 flex items-end md:items-center justify-center md:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ticket-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs no-print"
          />

          <motion.div
            initial={{ y: 36, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 36, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full md:max-w-2xl max-h-[92vh] overflow-y-auto bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-t-3xl md:rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl"
          >
            <div className="md:hidden pt-3 pb-1 flex justify-center no-print">
              <div className="w-10 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700" />
            </div>

            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 no-print">
              <div className="flex items-center gap-2.5 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                <span className="text-sm font-bold">Đặt chỗ thành công (Demo)</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng vé xác nhận"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Printable Ticket Area */}
            <div id="hubs-printable-ticket" className="p-6 space-y-6">
              <div className="relative rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden bg-slate-50 dark:bg-slate-950/60">
                <CulturalCornerOrnaments subtle />
                <div
                  className="px-5 py-4 flex flex-wrap items-center justify-between gap-2"
                  style={{
                    backgroundColor: 'var(--hubs-primary)',
                    color: 'var(--hubs-primary-contrast)',
                  }}
                >
                  <div>
                    <p className="text-[11px] opacity-85">HUBS · Homies ULIS Booking System</p>
                    <h3 id="ticket-modal-title" className="text-base sm:text-lg font-bold">
                      Vé xác nhận giữ chỗ
                    </h3>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] opacity-85">Mã đặt chỗ</p>
                    <p className="font-mono-tabular text-sm font-bold">{booking.id}</p>
                  </div>
                </div>

                <div className="p-5 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                  <div className="sm:col-span-7 space-y-3 text-sm">
                    <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
                      <p className="text-xs text-slate-500 dark:text-slate-400">Khu vực & Vị trí</p>
                      <p className="text-lg font-extrabold text-slate-950 dark:text-white mt-0.5">
                        {booking.roomName} ·{' '}
                        <span className="font-mono-tabular">{booking.seatCode}</span>
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {booking.seatType} · {booking.guests} người
                      </p>
                    </div>

                    <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs sm:text-sm">
                      <div>
                        <dt className="text-slate-500 dark:text-slate-400 text-xs">Sinh viên</dt>
                        <dd className="font-semibold text-slate-900 dark:text-white">
                          {booking.fullName}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-500 dark:text-slate-400 text-xs">MSSV</dt>
                        <dd className="font-mono-tabular font-semibold text-slate-900 dark:text-white">
                          {booking.studentId}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-500 dark:text-slate-400 text-xs">Ngày học</dt>
                        <dd className="font-mono-tabular font-semibold text-slate-900 dark:text-white">
                          {booking.date}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-500 dark:text-slate-400 text-xs">Khung giờ</dt>
                        <dd className="font-mono-tabular font-semibold text-slate-900 dark:text-white">
                          {booking.startTime} – {booking.endTime}
                        </dd>
                      </div>
                      <div className="col-span-2">
                        <dt className="text-slate-500 dark:text-slate-400 text-xs">Email ULIS</dt>
                        <dd className="font-medium text-slate-800 dark:text-slate-200 break-all">
                          {booking.email}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div
                    ref={qrContainerRef}
                    className="sm:col-span-5 flex flex-col items-center justify-center p-4 rounded-xl bg-white text-slate-900 border border-slate-200"
                  >
                    <QRCodeCanvas
                      value={booking.qrPayload}
                      size={156}
                      level="M"
                      includeMargin={false}
                    />
                    <span className="mt-2 font-mono-tabular text-[11px] font-semibold text-slate-600">
                      {booking.id}
                    </span>
                  </div>
                </div>

                <div className="px-5 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-200 text-xs sm:text-sm font-medium">
                  Vui lòng có mặt và check-in trong vòng 15 phút kể từ giờ hẹn.
                </div>
              </div>

              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Lưu ý: Vé được lưu cục bộ trên trình duyệt hiện tại để phục vụ minh họa quy trình đặt chỗ HUBS.
              </p>
            </div>

            <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 no-print pb-safe">
              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={handleDownloadTicket}
                  className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold inline-flex items-center justify-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Tải vé</span>
                </button>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold inline-flex items-center justify-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <Printer className="w-4 h-4" aria-hidden="true" />
                  <span>In vé</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  triggerHaptic('light', hapticsEnabled);
                  onBookAnother();
                }}
                className="min-h-[44px] px-5 py-2 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-2"
                style={{
                  backgroundColor: 'var(--hubs-primary)',
                  color: 'var(--hubs-primary-contrast)',
                }}
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Đặt chỗ khác</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') return null;
  return createPortal(modalContent, document.body);
};

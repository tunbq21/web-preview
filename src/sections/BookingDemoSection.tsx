import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Info,
  PlugZap,
  QrCode,
  RotateCcw,
  SunMedium,
  Ticket,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BookingModal } from '../components/BookingModal';
import { BookingTicketModal } from '../components/BookingTicketModal';
import { ResilientImage } from '../components/ResilientImage';
import { STUDY_ROOMS } from '../data/rooms';
import type { RoomStats } from '../hooks/useBookingStore';
import type { BookingRecord, RoomId, Seat, SeatStatus } from '../types/hubs';
import { triggerHaptic } from '../utils/haptics';

interface BookingDemoSectionProps {
  selectedRoomId: RoomId;
  onSelectRoom: (roomId: RoomId) => void;
  bookings: BookingRecord[];
  getSeatStatus: (seat: Seat) => SeatStatus;
  getRoomStats: (roomId: RoomId) => RoomStats;
  onConfirmBooking: (record: BookingRecord) => void;
  onCancelBooking: (bookingId: string) => void;
  onResetDemoData: () => void;
  hapticsEnabled: boolean;
  onNotify: (type: 'success' | 'info' | 'warning', text: string) => void;
}

type SeatFilter = 'all' | 'available' | 'power' | 'window' | 'group';

export const BookingDemoSection: React.FC<BookingDemoSectionProps> = ({
  selectedRoomId,
  onSelectRoom,
  bookings,
  getSeatStatus,
  getRoomStats,
  onConfirmBooking,
  onCancelBooking,
  onResetDemoData,
  hapticsEnabled,
  onNotify,
}) => {
  const [seatFilter, setSeatFilter] = useState<SeatFilter>('all');
  const [activeSeatForBooking, setActiveSeatForBooking] = useState<Seat | null>(null);
  const [activeTicket, setActiveTicket] = useState<BookingRecord | null>(null);

  const selectedRoom = useMemo(
    () => STUDY_ROOMS.find((r) => r.id === selectedRoomId) || STUDY_ROOMS[0],
    [selectedRoomId]
  );

  const filteredSeats = useMemo(() => {
    return selectedRoom.seats.filter((seat) => {
      const status = getSeatStatus(seat);
      if (seatFilter === 'available') return status === 'available';
      if (seatFilter === 'power') return seat.hasPowerOutlet;
      if (seatFilter === 'window') return seat.nearWindow;
      if (seatFilter === 'group') return seat.type === 'Bàn nhóm';
      return true;
    });
  }, [selectedRoom.seats, seatFilter, getSeatStatus]);

  const seatsByZone = useMemo(() => {
    const map = new Map<string, Seat[]>();
    for (const seat of filteredSeats) {
      const list = map.get(seat.zone) || [];
      list.push(seat);
      map.set(seat.zone, list);
    }
    return Array.from(map.entries());
  }, [filteredSeats]);

  const handleSeatClick = (seat: Seat) => {
    const status = getSeatStatus(seat);
    if (status !== 'available') {
      triggerHaptic('warning', hapticsEnabled);
      onNotify(
        'warning',
        status === 'reserved'
          ? `Vị trí ${seat.code} hiện đã được giữ chỗ.`
          : `Vị trí ${seat.code} đang có sinh viên ngồi học.`
      );
      return;
    }
    triggerHaptic('medium', hapticsEnabled);
    setActiveSeatForBooking(seat);
  };

  const handleBookingCompleted = (record: BookingRecord) => {
    onConfirmBooking(record);
    setActiveSeatForBooking(null);
    setActiveTicket(record);
    onNotify('success', `Đã giữ chỗ ${record.seatCode} tại ${record.roomName}.`);
  };

  const handleReset = () => {
    triggerHaptic('light', hapticsEnabled);
    onResetDemoData();
    onNotify('info', 'Đã khôi phục toàn bộ sơ đồ ghế về trạng thái mẫu ban đầu.');
  };

  const currentStats = getRoomStats(selectedRoom.id);

  return (
    <section
      id="dat-cho-demo"
      className="py-16 md:py-24 border-b border-slate-200/60 dark:border-slate-800/60 hubs-section-band"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Section Header + Honest Demo Disclosure */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="hubs-glass rounded-2xl border p-5 sm:p-6 space-y-2.5 max-w-2xl">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              05. Trải nghiệm đặt chỗ tương tác (4 bước)
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              Đặt chỗ Demo tại Homies đa năng, Phòng C3 & Phòng B2
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Chọn khu vực tự học, nhấn vào một vị trí màu xanh còn trống để điền thông tin và nhận vé QR check-in ngay lập tức.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-auto">
            <button
              type="button"
              onClick={handleReset}
              className="min-h-[44px] px-4 py-2 rounded-xl hubs-glass border text-xs font-semibold inline-flex items-center gap-2 hover:opacity-90 transition-opacity"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Khôi phục dữ liệu mẫu</span>
            </button>
          </div>
        </div>

        {/* Honest Frontend Scope Banner */}
        <div className="p-4 rounded-xl border hubs-glass flex items-start gap-3 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
          <Info className="w-4 h-4 shrink-0 mt-0.5 text-slate-500" aria-hidden="true" />
          <p>
            <strong className="font-semibold text-slate-950 dark:text-white">
              Phạm vi minh họa Frontend:
            </strong>{' '}
            Dữ liệu đặt chỗ được lưu cục bộ bằng <code className="font-mono-tabular">LocalStorage</code> trên trình duyệt của bạn và giữ nguyên sau khi tải lại trang. Bản Demo không đồng bộ tập trung hay khóa chỗ đồng thời giữa nhiều thiết bị khác nhau.
          </p>
        </div>

        {/* STEP 1 — SELECT A ROOM */}
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-base sm:text-lg font-bold text-slate-950 dark:text-white">
              Bước 1. Chọn phòng tự học
            </h3>
            <span className="text-xs text-slate-600 dark:text-slate-300">
              3 khu vực triển khai thí điểm
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {STUDY_ROOMS.map((room) => {
              const stats = getRoomStats(room.id);
              const isSelected = room.id === selectedRoom.id;
              return (
                <motion.button
                  key={room.id}
                  type="button"
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ duration: 0.18 }}
                  onClick={() => {
                    triggerHaptic('light', hapticsEnabled);
                    onSelectRoom(room.id);
                  }}
                  aria-pressed={isSelected}
                  className={`group text-left rounded-2xl border overflow-hidden transition-shadow flex flex-col hubs-glass ${
                    isSelected
                      ? 'border-slate-950 dark:border-white ring-2 ring-slate-950/80 dark:ring-white/80 shadow-lg'
                      : 'hover:shadow-md'
                  }`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-800 relative">
                    <ResilientImage
                      src={room.imageUrl}
                      alt={room.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                      <span className="text-xs font-medium opacity-90">{room.locationLabel}</span>
                      <span className="text-xs font-mono-tabular opacity-90">{room.openHours}</span>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4 w-full">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-lg font-bold text-slate-950 dark:text-white">
                          {room.name}
                        </h4>
                        {isSelected && (
                          <span
                            className="text-xs font-semibold"
                            style={{ color: 'var(--hubs-primary)' }}
                          >
                            Đang chọn
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {room.description}
                      </p>
                    </div>

                    {/* Dynamic Availability Metrics */}
                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-4 gap-2 text-center font-mono-tabular">
                      <div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 font-sans">Tổng</p>
                        <p className="text-sm font-bold text-slate-950 dark:text-white">{stats.total}</p>
                      </div>
                      <div>
                        <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-sans">Trống</p>
                        <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{stats.available}</p>
                      </div>
                      <div>
                        <p className="text-[11px] text-amber-600 dark:text-amber-400 font-sans">Đã đặt</p>
                        <p className="text-sm font-bold text-amber-600 dark:text-amber-400">{stats.reserved}</p>
                      </div>
                      <div>
                        <p className="text-[11px] text-red-600 dark:text-red-400 font-sans">Đang ngồi</p>
                        <p className="text-sm font-bold text-red-600 dark:text-red-400">{stats.occupied}</p>
                      </div>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* STEP 2 — INTERACTIVE SEATING LAYOUT */}
        <div className="rounded-2xl border hubs-glass p-5 sm:p-7 space-y-6 shadow-md">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200/70 dark:border-slate-700/60">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-950 dark:text-white">
                Bước 2. Sơ đồ chỗ ngồi — {selectedRoom.name}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                Còn <strong className="font-mono-tabular text-emerald-600 dark:text-emerald-400">{currentStats.available}/{currentStats.total}</strong> vị trí trống · Nhấn vào ghế Trống để mở biểu mẫu đặt chỗ
              </p>
            </div>

            {/* Seat Legend (Color + Icon + Text Label) */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
              <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>Trống (có thể đặt)</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-amber-700 dark:text-amber-400">
                <Clock className="w-4 h-4" aria-hidden="true" />
                <span>Đã đặt</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-red-700 dark:text-red-400">
                <UserCheck className="w-4 h-4" aria-hidden="true" />
                <span>Đang có người ngồi</span>
              </span>
            </div>
          </div>

          {/* Seat Attribute Filters */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: 'Tất cả vị trí' },
                { id: 'available', label: 'Chỉ ghế trống' },
                { id: 'power', label: 'Có ổ cắm điện' },
                { id: 'window', label: 'Gần cửa sổ' },
                { id: 'group', label: 'Bàn nhóm' },
              ] as const
            ).map((filter) => {
              const active = seatFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => {
                    triggerHaptic('light', hapticsEnabled);
                    setSeatFilter(filter.id);
                  }}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap ${
                    active
                      ? 'border-transparent'
                      : 'border-slate-200/80 dark:border-slate-700/80 bg-white/60 dark:bg-slate-900/50 text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800'
                  }`}
                  style={
                    active
                      ? {
                          backgroundColor: 'var(--hubs-primary)',
                          color: 'var(--hubs-primary-contrast)',
                        }
                      : undefined
                  }
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          {/* Zone-grouped Seat Grid with Smooth Room Switch */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedRoom.id}-${seatFilter}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
          {seatsByZone.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                Không có vị trí nào khớp bộ lọc hiện tại trong {selectedRoom.name}.
              </p>
              <button
                type="button"
                onClick={() => setSeatFilter('all')}
                className="text-xs font-semibold underline"
                style={{ color: 'var(--hubs-primary)' }}
              >
                Hiển thị lại tất cả vị trí
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {seatsByZone.map(([zoneName, zoneSeats]) => (
                <div key={zoneName} className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <span>{zoneName}</span>
                    <span className="font-mono-tabular">{zoneSeats.length} vị trí</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                    {zoneSeats.map((seat) => {
                      const status = getSeatStatus(seat);
                      const isAvailable = status === 'available';

                      const stateStyles =
                        status === 'available'
                          ? 'border-emerald-300 dark:border-emerald-700/70 bg-emerald-50/70 dark:bg-emerald-950/30 hover:border-emerald-500 dark:hover:border-emerald-500 cursor-pointer active:scale-[0.98]'
                          : status === 'reserved'
                          ? 'border-amber-300/80 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/25 opacity-75 cursor-not-allowed'
                          : 'border-red-300/80 dark:border-red-800/70 bg-red-50/70 dark:bg-red-950/25 opacity-70 cursor-not-allowed';

                      const statusText =
                        status === 'available'
                          ? 'Trống'
                          : status === 'reserved'
                          ? 'Đã đặt'
                          : 'Đang có người ngồi';

                      const StatusIcon =
                        status === 'available'
                          ? CheckCircle2
                          : status === 'reserved'
                          ? Clock
                          : UserCheck;

                      const statusTextColor =
                        status === 'available'
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : status === 'reserved'
                          ? 'text-amber-700 dark:text-amber-400'
                          : 'text-red-700 dark:text-red-400';

                      return (
                        <button
                          key={seat.id}
                          type="button"
                          disabled={!isAvailable}
                          onClick={() => handleSeatClick(seat)}
                          aria-label={`Ghế ${seat.code}, ${seat.type}, trạng thái ${statusText}${seat.hasPowerOutlet ? ', có ổ cắm' : ''}${seat.nearWindow ? ', gần cửa sổ' : ''}`}
                          className={`min-h-[104px] p-3.5 rounded-xl border text-left transition-all flex flex-col justify-between gap-2.5 ${stateStyles}`}
                        >
                          <div className="flex items-start justify-between gap-2 w-full">
                            <div>
                              <span className="font-mono-tabular text-sm font-bold text-slate-950 dark:text-white block">
                                {seat.code}
                              </span>
                              <span className="text-xs text-slate-600 dark:text-slate-300">
                                {seat.type}
                                {seat.capacity > 1 ? ` (${seat.capacity} chỗ)` : ''}
                              </span>
                            </div>
                            <StatusIcon className={`w-4 h-4 shrink-0 ${statusTextColor}`} aria-hidden="true" />
                          </div>

                          <div className="space-y-1.5 w-full">
                            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-slate-600 dark:text-slate-300">
                              <span className="inline-flex items-center gap-1">
                                <PlugZap className="w-3 h-3" aria-hidden="true" />
                                {seat.hasPowerOutlet ? 'Có ổ cắm' : 'Không ổ cắm'}
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <SunMedium className="w-3 h-3" aria-hidden="true" />
                                {seat.nearWindow ? 'Cửa sổ' : 'Trong phòng'}
                              </span>
                            </div>
                            <p className={`text-[11px] font-bold ${statusTextColor}`}>
                              {statusText}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Persisted Demo Bookings History */}
        <div className="rounded-2xl border hubs-glass p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Ticket className="w-5 h-5" style={{ color: 'var(--hubs-primary)' }} aria-hidden="true" />
              <h3 className="text-base font-bold text-slate-950 dark:text-white">
                Vé giữ chỗ của bạn trong phiên Demo ({bookings.length})
              </h3>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Lưu tự động trong LocalStorage
            </span>
          </div>

          {bookings.length === 0 ? (
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Chưa có vé nào được tạo. Hãy chọn một vị trí màu xanh ở Bước 2 để trải nghiệm đặt chỗ và nhận mã QR.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {bookings.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-mono-tabular font-semibold text-slate-900 dark:text-white">
                        {item.id}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.roomName}</span>
                    </div>
                    <p className="text-sm font-bold text-slate-950 dark:text-white truncate">
                      Ghế {item.seatCode} · {item.fullName} ({item.studentId})
                    </p>
                    <p className="text-xs font-mono-tabular text-slate-600 dark:text-slate-300">
                      {item.date} · {item.startTime} – {item.endTime}
                      {item.guests > 1 ? ` · ${item.guests} người` : ''}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        triggerHaptic('light', hapticsEnabled);
                        setActiveTicket(item);
                      }}
                      className="min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5"
                      style={{
                        backgroundColor: 'var(--hubs-primary)',
                        color: 'var(--hubs-primary-contrast)',
                      }}
                    >
                      <QrCode className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Xem vé QR</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        triggerHaptic('light', hapticsEnabled);
                        onCancelBooking(item.id);
                        onNotify('info', `Đã hủy giữ chỗ mẫu cho ghế ${item.seatCode}.`);
                      }}
                      aria-label={`Hủy vé ${item.id}`}
                      className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Step 3: Booking Form Modal / Bottom Sheet */}
      <BookingModal
        seat={activeSeatForBooking}
        room={selectedRoom}
        hapticsEnabled={hapticsEnabled}
        onClose={() => setActiveSeatForBooking(null)}
        onConfirmBooking={handleBookingCompleted}
      />

      {/* Step 4: Confirmation QR Ticket Modal */}
      <BookingTicketModal
        booking={activeTicket}
        hapticsEnabled={hapticsEnabled}
        onClose={() => setActiveTicket(null)}
        onBookAnother={() => setActiveTicket(null)}
      />
    </section>
  );
};

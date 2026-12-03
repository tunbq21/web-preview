import { useCallback, useMemo, useState } from 'react';
import { STUDY_ROOMS } from '../data/rooms';
import type { BookingRecord, RoomId, Seat, SeatStatus } from '../types/hubs';
import { readStorage, removeStorage, writeStorage } from '../utils/storage';

const BOOKINGS_STORAGE_KEY = 'hubs_demo_bookings_v1';

export interface RoomStats {
  total: number;
  available: number;
  reserved: number;
  occupied: number;
}

export function useBookingStore() {
  const [bookings, setBookings] = useState<BookingRecord[]>(() => {
    const saved = readStorage<BookingRecord[]>(BOOKINGS_STORAGE_KEY, []);
    return Array.isArray(saved) ? saved : [];
  });

  const reservedSeatIds = useMemo(() => {
    return new Set(bookings.map((b) => b.seatId));
  }, [bookings]);

  const getSeatStatus = useCallback(
    (seat: Seat): SeatStatus => {
      if (reservedSeatIds.has(seat.id)) {
        return 'reserved';
      }
      return seat.initialStatus;
    },
    [reservedSeatIds]
  );

  const getRoomStats = useCallback(
    (roomId: RoomId): RoomStats => {
      const room = STUDY_ROOMS.find((r) => r.id === roomId);
      if (!room) {
        return { total: 0, available: 0, reserved: 0, occupied: 0 };
      }
      let available = 0;
      let reserved = 0;
      let occupied = 0;
      for (const seat of room.seats) {
        const status = getSeatStatus(seat);
        if (status === 'available') available += 1;
        else if (status === 'reserved') reserved += 1;
        else occupied += 1;
      }
      return {
        total: room.seats.length,
        available,
        reserved,
        occupied,
      };
    },
    [getSeatStatus]
  );

  const addBooking = useCallback((record: BookingRecord) => {
    setBookings((prev) => {
      const next = [record, ...prev.filter((item) => item.seatId !== record.seatId)];
      writeStorage(BOOKINGS_STORAGE_KEY, next);
      return next;
    });
  }, []);

  const cancelBooking = useCallback((bookingId: string) => {
    setBookings((prev) => {
      const next = prev.filter((item) => item.id !== bookingId);
      writeStorage(BOOKINGS_STORAGE_KEY, next);
      return next;
    });
  }, []);

  const resetDemoData = useCallback(() => {
    removeStorage(BOOKINGS_STORAGE_KEY);
    setBookings([]);
  }, []);

  return {
    bookings,
    getSeatStatus,
    getRoomStats,
    addBooking,
    cancelBooking,
    resetDemoData,
  };
}

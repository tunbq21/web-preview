import type { StudyRoom, Seat } from '../types/hubs';

function buildHomiesSeats(): Seat[] {
  const seats: Seat[] = [];
  // 4 window solo seats (H-W01 .. H-W04)
  for (let i = 1; i <= 4; i++) {
    seats.push({
      id: `homies-W0${i}`,
      code: `H-W0${i}`,
      roomId: 'homies-da-nang',
      zone: 'Dãy cửa sổ',
      type: 'Ghế đơn',
      capacity: 1,
      hasPowerOutlet: true,
      nearWindow: true,
      initialStatus: i === 2 ? 'occupied' : i === 4 ? 'reserved' : 'available',
      row: 1,
      col: i,
    });
  }
  // 4 duo seats (H-D01 .. H-D04)
  for (let i = 1; i <= 4; i++) {
    seats.push({
      id: `homies-D0${i}`,
      code: `H-D0${i}`,
      roomId: 'homies-da-nang',
      zone: 'Khu trung tâm',
      type: 'Bàn đôi',
      capacity: 2,
      hasPowerOutlet: i % 2 === 1,
      nearWindow: false,
      initialStatus: i === 1 ? 'occupied' : 'available',
      row: 2,
      col: i,
    });
  }
  // 4 group tables (H-G01 .. H-G04)
  for (let i = 1; i <= 4; i++) {
    seats.push({
      id: `homies-G0${i}`,
      code: `H-G0${i}`,
      roomId: 'homies-da-nang',
      zone: 'Khu thảo luận nhóm',
      type: 'Bàn nhóm',
      capacity: i <= 2 ? 4 : 6,
      hasPowerOutlet: true,
      nearWindow: i === 1 || i === 3,
      initialStatus: i === 3 ? 'reserved' : i === 4 ? 'occupied' : 'available',
      row: 3,
      col: i,
    });
  }
  return seats;
}

function buildC3Seats(): Seat[] {
  const seats: Seat[] = [];
  // Quiet individual study desks in C3 (C3-A01..A04, C3-B01..B04, C3-C01..C04)
  const rows = ['A', 'B', 'C'];
  rows.forEach((rowLetter, rowIdx) => {
    for (let col = 1; col <= 4; col++) {
      const code = `C3-${rowLetter}0${col}`;
      let initialStatus: Seat['initialStatus'] = 'available';
      if ((rowLetter === 'A' && col === 2) || (rowLetter === 'B' && col === 3) || (rowLetter === 'C' && col === 1)) {
        initialStatus = 'occupied';
      } else if ((rowLetter === 'A' && col === 4) || (rowLetter === 'B' && col === 1)) {
        initialStatus = 'reserved';
      }
      seats.push({
        id: `c3-${rowLetter}0${col}`,
        code,
        roomId: 'phong-c3',
        zone: rowLetter === 'A' ? 'Dãy cửa sổ yên tĩnh' : `Dãy tự học ${rowLetter}`,
        type: rowLetter === 'C' && col >= 3 ? 'Bàn đôi' : 'Ghế đơn',
        capacity: rowLetter === 'C' && col >= 3 ? 2 : 1,
        hasPowerOutlet: col <= 3,
        nearWindow: rowLetter === 'A',
        initialStatus,
        row: rowIdx + 1,
        col,
      });
    }
  });
  return seats;
}

function buildB2Seats(): Seat[] {
  const seats: Seat[] = [];
  // B2 mixed solo window desks + collaborative booths (10 seats)
  for (let col = 1; col <= 4; col++) {
    seats.push({
      id: `b2-S0${col}`,
      code: `B2-S0${col}`,
      roomId: 'phong-b2',
      zone: 'Hành lang sáng',
      type: 'Ghế đơn',
      capacity: 1,
      hasPowerOutlet: true,
      nearWindow: true,
      initialStatus: col === 3 ? 'occupied' : 'available',
      row: 1,
      col,
    });
  }
  for (let col = 1; col <= 4; col++) {
    seats.push({
      id: `b2-M0${col}`,
      code: `B2-M0${col}`,
      roomId: 'phong-b2',
      zone: 'Khu bàn đôi',
      type: 'Bàn đôi',
      capacity: 2,
      hasPowerOutlet: col !== 2,
      nearWindow: false,
      initialStatus: col === 1 ? 'reserved' : col === 4 ? 'occupied' : 'available',
      row: 2,
      col,
    });
  }
  for (let col = 1; col <= 2; col++) {
    seats.push({
      id: `b2-N0${col}`,
      code: `B2-N0${col}`,
      roomId: 'phong-b2',
      zone: 'Booth nhóm B2',
      type: 'Bàn nhóm',
      capacity: 4,
      hasPowerOutlet: true,
      nearWindow: false,
      initialStatus: col === 2 ? 'reserved' : 'available',
      row: 3,
      col,
    });
  }
  return seats;
}

const BASE = import.meta.env.BASE_URL;

export const STUDY_ROOMS: StudyRoom[] = [
  {
    id: 'homies-da-nang',
    name: 'Homies đa năng',
    shortName: 'Homies đa năng',
    locationLabel: 'Khu vực trung tâm Homies ULIS',
    description:
      'Không gian mở kết hợp giữa dãy ghế đơn sát cửa sổ và bàn nhóm linh hoạt 4–6 chỗ, phù hợp cho cả tự học và họp nhóm dự án.',
    highlights: ['Bàn nhóm 4–6 người', 'Nhiều ổ cắm', 'Ánh sáng tự nhiên'],
    imageUrl: `${BASE}src/assets/images/room_homies_multipurpose_1796316261124.jpg`,
    imageAlt: 'Ảnh minh họa ý tưởng không gian Homies đa năng tại ULIS',
    openHours: '07:30 – 20:30',
    seats: buildHomiesSeats(),
  },
  {
    id: 'phong-c3',
    name: 'Phòng tự học C3',
    shortName: 'Phòng C3',
    locationLabel: 'Tòa C3 · ULIS',
    description:
      'Khu vực ưu tiên sự tập trung cao độ với các dãy bàn đơn bố trí gọn gàng, hạn chế tiếng ồn cho ôn thi và đọc tài liệu.',
    highlights: ['Yên tĩnh tập trung', 'Ổ cắm từng dãy', 'Đèn học dịu mắt'],
    imageUrl: `${BASE}src/assets/images/room_c3_study_1796316264330.jpg`,
    imageAlt: 'Ảnh minh họa ý tưởng Phòng tự học C3 yên tĩnh',
    openHours: '07:30 – 20:00',
    seats: buildC3Seats(),
  },
  {
    id: 'phong-b2',
    name: 'Phòng tự học B2',
    shortName: 'Phòng B2',
    locationLabel: 'Tòa B2 · ULIS',
    description:
      'Không gian cân bằng giữa dãy bàn đơn dọc cửa sổ và các booth nhóm nhỏ, thuận tiện chuyển đổi giữa học cá nhân và trao đổi cặp.',
    highlights: ['Booth nhóm gọn', 'Cửa sổ thoáng', 'Thuận tiện khu B'],
    imageUrl: `${BASE}src/assets/images/room_b2_study_1796316360657.jpg`,
    imageAlt: 'Ảnh minh họa ý tưởng Phòng tự học B2 với dãy đơn và booth nhóm',
    openHours: '07:30 – 20:00',
    seats: buildB2Seats(),
  },
];

export const AVAILABLE_TIME_SLOTS = [
  '07:30',
  '08:00',
  '08:30',
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '12:00',
  '12:30',
  '13:00',
  '13:30',
  '14:00',
  '14:30',
  '15:00',
  '15:30',
  '16:00',
  '16:30',
  '17:00',
  '17:30',
  '18:00',
  '18:30',
  '19:00',
  '19:30',
  '20:00',
  '20:30',
];

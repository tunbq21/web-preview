import type { FeedbackReview } from '../types/hubs';

export const SAMPLE_FEEDBACK_REVIEWS: FeedbackReview[] = [
  {
    id: 'sample-1',
    name: 'Sinh viên minh họa #01',
    faculty: 'Khoa Sư phạm Tiếng Anh',
    rating: 5,
    comment:
      'Sơ đồ phòng trực quan giúp mình biết trước Homies đa năng hay Phòng C3 còn bàn có ổ cắm để khỏi mất công đi lại nhiều lần.',
    createdAt: '2026-11-18T09:30:00.000Z',
    isDemoSample: true,
  },
  {
    id: 'sample-2',
    name: 'Sinh viên minh họa #02',
    faculty: 'Khoa Ngôn ngữ & Văn hóa Nhật Bản',
    rating: 5,
    comment:
      'Quy định check-in QR trong 15 phút rất hợp lý, hạn chế tình trạng đặt balo giữ chỗ cả buổi nhưng không ngồi học.',
    createdAt: '2026-11-22T14:15:00.000Z',
    isDemoSample: true,
  },
  {
    id: 'sample-3',
    name: 'Sinh viên minh họa #03',
    faculty: 'Khoa Ngôn ngữ & Văn hóa Hàn Quốc',
    rating: 4,
    comment:
      'Đặt bàn nhóm tại Phòng B2 trên điện thoại khá nhanh, có vé QR rõ ràng để cả nhóm theo dõi đúng khung giờ đã chọn.',
    createdAt: '2026-11-26T16:40:00.000Z',
    isDemoSample: true,
  },
];

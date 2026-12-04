export interface TeamMemberSlot {
  id: string;
  slotNumber: string;
  studentId: string;
  initials: string;
  fullName: string;
  role: string;
  description: string;
  accentTone: 'primary' | 'accent' | 'neutral';
}

export const TEAM_METADATA = {
  groupName: 'Nhóm 41 (C4RT1S)',
  className: 'Lớp FLF1007-01',
  university: 'Trường Đại học Ngoại ngữ – ĐHQGHN',
  note: 'Danh sách thành viên chính thức của Nhóm 41 (C4RT1S), Bộ môn Công nghệ thông tin và Truyền thông.',
};

export const TEAM_MEMBERS: TeamMemberSlot[] = [
  {
    id: 'member-06',
    slotNumber: '01',
    studentId: '25041383',
    initials: 'TH',
    fullName: 'Hoàng Thị Thúy Hiền',
    role: 'Nhóm trưởng · Điều phối & Liên hệ chính',
    description: 'Phụ trách điều phối chung dự án HUBS, tổng hợp đề xuất và đầu mối liên hệ của Nhóm 41 (C4RT1S).',
    accentTone: 'accent',
  },
  {
    id: 'member-01',
    slotNumber: '02',
    studentId: '25041379',
    initials: 'NH',
    fullName: 'Trần Ngọc Hân',
    role: 'Thành viên · Khảo sát & Phân tích dữ liệu',
    description: 'Tham gia xây dựng bảng hỏi khảo sát 115 sinh viên ULIS và phân tích nhu cầu không gian tự học.',
    accentTone: 'primary',
  },
  {
    id: 'member-02',
    slotNumber: '03',
    studentId: '25042419',
    initials: 'TH',
    fullName: 'Cù Thị Thanh Hậu',
    role: 'Thành viên · Nội dung & Truyền thông',
    description: 'Phụ trách nội dung đề xuất, kế hoạch truyền thông và thiết kế bộ ấn phẩm giới thiệu dự án.',
    accentTone: 'neutral',
  },
  {
    id: 'member-03',
    slotNumber: '04',
    studentId: '25042667',
    initials: 'MH',
    fullName: 'Phạm Minh Hậu',
    role: 'Thành viên · Thiết kế & Phát triển Web Demo',
    description: 'Phụ trách thiết kế giao diện trải nghiệm, sơ đồ chỗ ngồi tương tác và quy trình đặt bàn QR.',
    accentTone: 'primary',
  },
  {
    id: 'member-04',
    slotNumber: '05',
    studentId: '25040315',
    initials: 'ĐH',
    fullName: 'Đàm Thị Thu Hiền',
    role: 'Thành viên · Vận hành & Quy trình CTV',
    description: 'Xây dựng quy trình hướng dẫn check-in 15 phút và phối hợp triển khai thử nghiệm tại phòng tự học.',
    accentTone: 'accent',
  },
  {
    id: 'member-05',
    slotNumber: '06',
    studentId: '25042421',
    initials: 'ĐT',
    fullName: 'Đinh Thu Hiền',
    role: 'Thành viên · Dự trù kinh phí & Hậu cần',
    description: 'Phụ trách lập dự toán hạ tầng tem QR, bảng mica và hậu cần cho giai đoạn thử nghiệm.',
    accentTone: 'neutral',
  },
  {
    id: 'member-07',
    slotNumber: '07',
    studentId: '25041272',
    initials: 'HH',
    fullName: 'Hoàng Thu Hiền',
    role: 'Thành viên · Đánh giá & Kiểm thử trải nghiệm',
    description: 'Tham gia kiểm thử quy trình đặt chỗ, thu thập góp ý và hoàn thiện hồ sơ báo cáo dự án.',
    accentTone: 'primary',
  },
];

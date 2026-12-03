export interface TeamMemberSlot {
  id: string;
  slotNumber: string;
  initials: string;
  fullName: string;
  role: string;
  description: string;
  accentTone: 'primary' | 'accent' | 'neutral';
}

export const TEAM_METADATA = {
  groupName: 'Nhóm 41 (C4RT1S)',
  className: 'Lớp FLF1007',
  university: 'Trường Đại học Ngoại ngữ – ĐHQGHN',
  note: 'Danh sách 7 vị trí thành viên có thể cập nhật trực tiếp trong tệp cấu hình dữ liệu đội ngũ trước khi nộp hoặc thuyết trình.',
};

export const TEAM_MEMBERS: TeamMemberSlot[] = [
  {
    id: 'member-01',
    slotNumber: '01',
    initials: 'TV1',
    fullName: 'Thành viên 01 (Chưa cập nhật tên)',
    role: 'Điều phối dự án & Quản lý tiến độ',
    description: 'Vị trí mẫu dành cho thành viên phụ trách điều phối chung và kết nối các hạng mục của Nhóm 41.',
    accentTone: 'primary',
  },
  {
    id: 'member-02',
    slotNumber: '02',
    initials: 'TV2',
    fullName: 'Thành viên 02 (Chưa cập nhật tên)',
    role: 'Khảo sát sinh viên & Phân tích dữ liệu',
    description: 'Vị trí mẫu dành cho thành viên tổng hợp khảo sát 115 sinh viên và báo cáo nhu cầu thực tế.',
    accentTone: 'accent',
  },
  {
    id: 'member-03',
    slotNumber: '03',
    initials: 'TV3',
    fullName: 'Thành viên 03 (Chưa cập nhật tên)',
    role: 'Thiết kế trải nghiệm & Giao diện (UI/UX)',
    description: 'Vị trí mẫu dành cho thành viên phụ trách luồng đặt chỗ 4 bước và nhận diện HUBS.',
    accentTone: 'neutral',
  },
  {
    id: 'member-04',
    slotNumber: '04',
    initials: 'TV4',
    fullName: 'Thành viên 04 (Chưa cập nhật tên)',
    role: 'Phát triển Web & Hệ thống QR',
    description: 'Vị trí mẫu dành cho thành viên xây dựng ứng dụng web, sơ đồ ghế và vé QR.',
    accentTone: 'primary',
  },
  {
    id: 'member-05',
    slotNumber: '05',
    initials: 'TV5',
    fullName: 'Thành viên 05 (Chưa cập nhật tên)',
    role: 'Nội dung & Truyền thông dự án',
    description: 'Vị trí mẫu dành cho thành viên phụ trách poster, standee và thông điệp truyền thông.',
    accentTone: 'accent',
  },
  {
    id: 'member-06',
    slotNumber: '06',
    initials: 'TV6',
    fullName: 'Thành viên 06 (Chưa cập nhật tên)',
    role: 'Vận hành thực địa & Điều phối CTV',
    description: 'Vị trí mẫu dành cho thành viên quản lý lắp đặt bảng mica QR và hỗ trợ tại Homies.',
    accentTone: 'neutral',
  },
  {
    id: 'member-07',
    slotNumber: '07',
    initials: 'TV7',
    fullName: 'Thành viên 07 (Chưa cập nhật tên)',
    role: 'Dự trù ngân sách & Đánh giá hiệu quả',
    description: 'Vị trí mẫu dành cho thành viên theo dõi dự toán 5.000.000 VNĐ và tổng kết pilot.',
    accentTone: 'primary',
  },
];

export interface SurveyStat {
  id: string;
  value: number;
  prefix?: string;
  suffix: string;
  decimalPlaces?: number;
  label: string;
  detail: string;
  accent?: 'primary' | 'accent' | 'neutral';
}

export interface BenefitItem {
  number: string;
  title: string;
  audience: 'Sinh viên' | 'Quản lý không gian' | 'Cả hai';
  summary: string;
  impact: string;
}

export interface FeatureCapability {
  id: string;
  title: string;
  description: string;
  deliveryMode: 'frontend-demo' | 'requires-backend';
  deliveryNote: string;
}

export interface TimelinePhase {
  id: string;
  phaseLabel: string;
  period: string;
  title: string;
  description: string;
  milestones: string[];
}

export interface BudgetItem {
  id: string;
  category: string;
  description: string;
  amountVnd: number;
}

export const PROJECT_INFO = {
  codeName: 'HUBS',
  fullName: 'Homies ULIS Booking System',
  slogan: 'Chạm QR – Giữ chỗ thật, học hết mình tại Homies ULIS',
  shortDescription:
    'Hệ thống đặt chỗ không gian tự học qua mã QR tại Homies ULIS giúp sinh viên kiểm tra trạng thái bàn trống trực quan, giữ chỗ trước khi đến và check-in nhanh chóng ngay trên trình duyệt.',
  teamName: 'Nhóm 41 (C4RT1S)',
  courseClass: 'Lớp FLF1007',
  institution: 'Trường Đại học Ngoại ngữ – Đại học Quốc gia Hà Nội (ULIS – VNU)',
  address: 'Số 2 Phạm Văn Đồng, Cầu Giấy, Hà Nội',
  phonePlaceholder: '0812 772 682 (Hoàng Thị Thúy Hiền – Nhóm trưởng)',
  emailPlaceholder: 'letu4030@gmail.com',
  receiverEmail: 'letu4030@gmail.com',
  fanpagePlaceholder: 'https://facebook.com/hubs-ulis-demo',
  surveySampleSize: 115,
  totalBudgetVnd: 5_000_000,
};

export const SURVEY_STATS: SurveyStat[] = [
  {
    id: 'sample-size',
    value: 115,
    suffix: ' SV',
    label: 'Sinh viên tham gia khảo sát',
    detail: 'Dữ liệu thu thập từ khảo sát nhu cầu sử dụng không gian tự học Homies ULIS.',
    accent: 'primary',
  },
  {
    id: 'frequent-visitors',
    value: 80,
    prefix: '>',
    suffix: '%',
    label: 'Thường xuyên đến Homies',
    detail: 'Nhu cầu học tập và làm việc nhóm tại các phòng tự học diễn ra liên tục trong tuần.',
    accent: 'neutral',
  },
  {
    id: 'seat-difficulty',
    value: 81.7,
    suffix: '%',
    decimalPlaces: 1,
    label: 'Gặp khó khăn tìm chỗ phù hợp',
    detail: 'Sinh viên mất thời gian di chuyển giữa các tòa nhà nhưng vẫn không có bàn hợp nhu cầu.',
    accent: 'accent',
  },
  {
    id: 'unknown-availability',
    value: 36.5,
    suffix: '%',
    decimalPlaces: 1,
    label: 'Không biết khu nào còn trống',
    detail: 'Thiếu thông tin trực quan trước khi đến khiến sinh viên khó chọn giữa Homies đa năng, C3 hay B2.',
    accent: 'neutral',
  },
  {
    id: 'support-website',
    value: 67,
    suffix: '%',
    label: 'Ủng hộ website đặt chỗ trước',
    detail: 'Đa số sinh viên sẵn sàng sử dụng nền tảng web kết hợp QR tại bàn để đặt chỗ minh bạch.',
    accent: 'primary',
  },
];

export const HUBS_BENEFITS: BenefitItem[] = [
  {
    number: '01',
    title: 'Tìm chỗ trong 10 giây',
    audience: 'Sinh viên',
    summary:
      'Mở web ngay trước khi rời lớp hoặc ký túc xá để xem ngay phòng nào còn bàn trống, không còn đi vòng qua nhiều khu tự học.',
    impact: 'Giảm thời gian di chuyển tìm bàn vào giờ cao điểm ôn thi.',
  },
  {
    number: '02',
    title: 'Xóa bỏ ghế trống ảo',
    audience: 'Cả hai',
    summary:
      'Quy tắc check-in QR tại bàn trong vòng 15 phút giúp hạn chế tình trạng đặt giữ chỗ bằng balo hoặc bỏ trống không sử dụng.',
    impact: 'Tăng công suất khai thác ghế thực tế tại Homies ULIS.',
  },
  {
    number: '03',
    title: 'Chọn đúng bàn hợp nhu cầu',
    audience: 'Sinh viên',
    summary:
      'Lọc nhanh theo ghế đơn yên tĩnh, bàn có ổ cắm laptop, vị trí gần cửa sổ hoặc bàn nhóm 4–6 người cho bài tập lớn.',
    impact: 'Phù hợp đồng thời cho tự học cá nhân và thảo luận nhóm.',
  },
  {
    number: '04',
    title: 'Chủ động kế hoạch học tập',
    audience: 'Sinh viên',
    summary:
      'Đặt khung giờ học rõ ràng tối đa 3 tiếng mỗi lượt, nhận vé điện tử kèm mã QR để sắp xếp lịch học giữa các ca.',
    impact: 'Hạn chế gián đoạn lịch học nhóm và chuẩn bị trước kỳ thi.',
  },
  {
    number: '05',
    title: 'Tiện lợi ngay trên trình duyệt',
    audience: 'Sinh viên',
    summary:
      'Không cần cài đặt ứng dụng nặng máy. Chỉ cần quét mã QR trên bảng mica tại bàn hoặc truy cập trình duyệt điện thoại.',
    impact: 'Tương thích mượt trên cả điện thoại và máy tính xách tay.',
  },
  {
    number: '06',
    title: 'Hỗ trợ nhà trường quản lý',
    audience: 'Quản lý không gian',
    summary:
      'Ghi nhận dữ liệu lượt đặt theo phòng, khung giờ và loại bàn để đơn vị quản lý tối ưu phân bổ không gian tự học.',
    impact: 'Có cơ sở định lượng phục vụ bảo trì và mở rộng Homies.',
  },
];

export const PRODUCT_FEATURES: FeatureCapability[] = [
  {
    id: 'qr-identify',
    title: 'Định danh bàn bằng QR Code',
    description:
      'Mỗi bàn hoặc vị trí ngồi được gắn mã QR riêng trên bảng mica, liên kết trực tiếp tới mã ghế trong hệ thống.',
    deliveryMode: 'frontend-demo',
    deliveryNote: 'Đã mô phỏng trên bản Demo (mã hóa thông tin ghế vào QR vé).',
  },
  {
    id: 'seat-status-demo',
    title: 'Hiển thị trạng thái chỗ ngồi trực quan',
    description:
      'Phân biệt rõ ba trạng thái Trống, Đã đặt và Đang có người ngồi bằng màu sắc kết hợp nhãn chữ và biểu tượng.',
    deliveryMode: 'requires-backend',
    deliveryNote: 'Bản Demo dùng dữ liệu mẫu + LocalStorage; triển khai thật cần máy chủ đồng bộ đa thiết bị.',
  },
  {
    id: 'room-selection',
    title: 'Chọn khu vực Homies đa năng, C3 & B2',
    description:
      'Chuyển đổi nhanh giữa ba khu vực tự học kèm bộ lọc ổ cắm điện, cửa sổ và bàn nhóm.',
    deliveryMode: 'frontend-demo',
    deliveryNote: 'Hoạt động đầy đủ ngay trên trình duyệt trong bản Demo.',
  },
  {
    id: 'seat-booking',
    title: 'Đặt chỗ với ràng buộc thời gian 3 giờ',
    description:
      'Kiểm tra hợp lệ họ tên, MSSV, email @vnu.edu.vn, số điện thoại và ngăn chọn khung giờ quá khứ hoặc vượt quá 3 tiếng.',
    deliveryMode: 'frontend-demo',
    deliveryNote: 'Kiểm tra biểu mẫu & lưu lịch đặt trên LocalStorage trình duyệt hiện tại.',
  },
  {
    id: 'qr-ticket',
    title: 'Xuất vé xác nhận kèm QR check-in',
    description:
      'Sinh mã đặt chỗ duy nhất, mã QR tự động, hỗ trợ tải ảnh vé và in vé trực tiếp với hướng dẫn check-in 15 phút.',
    deliveryMode: 'frontend-demo',
    deliveryNote: 'Tạo mã QR thời gian thực bằng qrcode.react và lưu lịch sử vé cục bộ.',
  },
  {
    id: 'central-sync',
    title: 'Đồng bộ đa thiết bị & Thống kê tập trung',
    description:
      'Ngăn trùng lịch giữa nhiều sinh viên trên các thiết bị khác nhau, tự động giải phóng ghế quá hạn 15 phút và tổng hợp báo cáo.',
    deliveryMode: 'requires-backend',
    deliveryNote: 'Cần cơ sở dữ liệu tập trung, xác thực VNU và tác vụ hẹn giờ phía máy chủ.',
  },
];

export const TIMELINE_PHASES: TimelinePhase[] = [
  {
    id: 'phase-1',
    phaseLabel: 'Giai đoạn 01',
    period: 'Tháng 10/2026 – Tháng 01/2027',
    title: 'Chuẩn bị & Khảo sát thực địa',
    description:
      'Hoàn thiện khảo sát nhu cầu 115 sinh viên, đo đạc sơ đồ mặt bằng ba khu vực, thiết kế giao diện HUBS và sản xuất ấn phẩm QR/mica.',
    milestones: [
      'Khảo sát & phân tích hành vi tìm chỗ tại Homies ULIS',
      'Lập sơ đồ mã hóa từng vị trí ngồi tại Homies đa năng, C3, B2',
      'Xây dựng nguyên mẫu web đặt chỗ và in thử bảng QR mica',
    ],
  },
  {
    id: 'phase-2',
    phaseLabel: 'Giai đoạn 02',
    period: '01/01/2027 – 31/03/2027',
    title: 'Vận hành thử nghiệm (Pilot)',
    description:
      'Triển khai thử nghiệm có kiểm soát tại không gian Homies với sự hỗ trợ của cộng tác viên trực phòng, thu thập phản hồi và tối ưu quy trình.',
    milestones: [
      'Lắp đặt bảng QR, standee và poster hướng dẫn tại 3 phòng',
      'Vận hành quy trình đặt chỗ – check-in 15 phút cùng cộng tác viên',
      'Tổng hợp dữ liệu sử dụng, đánh giá trải nghiệm và báo cáo kết quả',
    ],
  },
];

export const BUDGET_ITEMS: BudgetItem[] = [
  {
    id: 'qr-print',
    category: 'In ấn QR',
    description: 'In tem và thẻ mã QR định danh từng bàn/ghế tại 3 khu tự học.',
    amountVnd: 800_000,
  },
  {
    id: 'acrylic-boards',
    category: 'Bảng mica',
    description: 'Bảng mica chữ A/chữ L bảo vệ mã QR đặt cố định trên mặt bàn.',
    amountVnd: 400_000,
  },
  {
    id: 'server-db',
    category: 'Server & Database',
    description: 'Chi phí duy trì máy chủ web, tên miền và cơ sở dữ liệu vận hành pilot.',
    amountVnd: 1_000_000,
  },
  {
    id: 'standee',
    category: 'Standee',
    description: 'Standee đặt tại cửa ra vào hướng dẫn quy trình quét QR giữ chỗ.',
    amountVnd: 600_000,
  },
  {
    id: 'posters',
    category: 'Poster',
    description: 'Poster truyền thông và nội quy check-in trong vòng 15 phút.',
    amountVnd: 300_000,
  },
  {
    id: 'gifts',
    category: 'Quà tặng',
    description: 'Quà khích lệ sinh viên tham gia trải nghiệm thử nghiệm và góp ý.',
    amountVnd: 900_000,
  },
  {
    id: 'collaborators',
    category: 'Hỗ trợ cộng tác viên',
    description: 'Chi phí hỗ trợ đội ngũ CTV hướng dẫn check-in trực tiếp giai đoạn đầu.',
    amountVnd: 600_000,
  },
  {
    id: 'contingency',
    category: 'Dự phòng',
    description: 'Khoản dự phòng thay thế bảng QR hư hỏng hoặc phát sinh in ấn bổ sung.',
    amountVnd: 400_000,
  },
];

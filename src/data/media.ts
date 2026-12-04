export interface MediaGalleryItem {
  id: string;
  title: string;
  category: 'Không gian học' | 'Thiết bị QR' | 'Giao diện HUBS';
  caption: string;
  imageUrl: string;
  alt: string;
  aspectClass: string;
  isConceptPlaceholder: boolean;
}

const BASE = import.meta.env.BASE_URL;

export const MEDIA_CONFIG = {
  heroImageUrl: `${BASE}src/assets/images/hero_homies_space_1796316263475.jpg`,
  heroImageAlt: 'Ảnh thực tế không gian tự học Homies đa năng tại ULIS',
  // Video demo quay trực tiếp quy trình sử dụng HUBS (lưu tại public/videos/hubs-demo.webm)
  localDemoVideoUrl: `${BASE}videos/hubs-demo.webm`,
  // Thay URL video YouTube thực tế của nhóm tại đây khi phát hành video giới thiệu dự án
  youtubeEmbedUrl: '',
  youtubeWatchUrl: 'https://www.youtube.com',
  videoTitle: 'Video giới thiệu quy trình Chạm QR – Giữ chỗ thật tại Homies ULIS',
  videoDescription:
    'Video minh họa hành trình 4 bước từ lúc sinh viên kiểm tra bàn trống trên web, quét QR trên bảng mica đến khi check-in tại chỗ.',
  videoCoverUrl: `${BASE}src/assets/images/hubs_tablet_mockup_1796316343209.jpg`,
  galleryNote:
    'Hình ảnh thực tế không gian tự học tại Homies đa năng, Phòng C3, Phòng B2 cùng mô hình tem QR & giao diện sản phẩm HUBS.',
};

export const GALLERY_ITEMS: MediaGalleryItem[] = [
  {
    id: 'gallery-homies',
    title: 'Không gian Homies đa năng',
    category: 'Không gian học',
    caption: 'Ảnh thực tế khu vực Homies đa năng với hệ thống bàn nhóm và ghế ngồi phục vụ học tập, thảo luận.',
    imageUrl: `${BASE}src/assets/images/room_homies_multipurpose_1796316261124.jpg`,
    alt: 'Ảnh thực tế không gian Homies đa năng ULIS',
    aspectClass: 'aspect-[4/3]',
    isConceptPlaceholder: false,
  },
  {
    id: 'gallery-c3',
    title: 'Phòng tự học C3 (HOMIES C3)',
    category: 'Không gian học',
    caption: 'Ảnh thực tế không gian Homies C3 — ULIS Co-working Space với dãy bàn tự học yên tĩnh và giá sách.',
    imageUrl: `${BASE}src/assets/images/room_c3_study_1796316264330.jpg`,
    alt: 'Ảnh thực tế Phòng tự học Homies C3 ULIS',
    aspectClass: 'aspect-[4/3]',
    isConceptPlaceholder: false,
  },
  {
    id: 'gallery-b2',
    title: 'Phòng tự học B2',
    category: 'Không gian học',
    caption: 'Ảnh thực tế Phòng B2 với các cụm ghế sofa thảo luận, bàn đơn ven cửa sổ và không gian đọc sách.',
    imageUrl: `${BASE}src/assets/images/room_b2_study_1796316360657.jpg`,
    alt: 'Ảnh thực tế Phòng tự học B2 ULIS',
    aspectClass: 'aspect-[4/3]',
    isConceptPlaceholder: false,
  },
  {
    id: 'gallery-qr',
    title: 'Bảng mica QR định danh tại bàn',
    category: 'Thiết bị QR',
    caption: 'Mẫu bảng mica đặt cố định trên mỗi bàn để sinh viên quét check-in trong vòng 15 phút.',
    imageUrl: `${BASE}src/assets/images/qr_desk_stand_1796316263239.jpg`,
    alt: 'Minh họa bảng mica QR trên mặt bàn gỗ',
    aspectClass: 'aspect-[4/3]',
    isConceptPlaceholder: true,
  },
  {
    id: 'gallery-ui',
    title: 'Giao diện HUBS trên tablet & điện thoại',
    category: 'Giao diện HUBS',
    caption: 'Minh họa trải nghiệm chọn sơ đồ chỗ ngồi đồng bộ trên máy tính bảng và thiết bị di động.',
    imageUrl: `${BASE}src/assets/images/hubs_tablet_mockup_1796316343209.jpg`,
    alt: 'Minh họa giao diện HUBS trên tablet và smartphone',
    aspectClass: 'aspect-[16/9]',
    isConceptPlaceholder: true,
  },
];

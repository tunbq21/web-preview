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
  heroImageAlt: 'Ảnh minh họa ý tưởng không gian tự học Homies ULIS hiện đại với ánh sáng tự nhiên',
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
    'Các hình ảnh dưới đây là ảnh minh họa ý tưởng không gian và nguyên mẫu sản phẩm do nhóm chuẩn bị trước giai đoạn lắp đặt thực tế tại ULIS.',
};

export const GALLERY_ITEMS: MediaGalleryItem[] = [
  {
    id: 'gallery-homies',
    title: 'Không gian Homies đa năng',
    category: 'Không gian học',
    caption: 'Minh họa ý tưởng khu vực bàn nhóm và dãy ghế đơn mở rộng phục vụ học nhóm và tự học.',
    imageUrl: `${BASE}src/assets/images/room_homies_multipurpose_1796316261124.jpg`,
    alt: 'Minh họa không gian Homies đa năng',
    aspectClass: 'aspect-[4/3]',
    isConceptPlaceholder: true,
  },
  {
    id: 'gallery-c3',
    title: 'Phòng tự học C3',
    category: 'Không gian học',
    caption: 'Minh họa khu vực tự học yên tĩnh với dãy bàn đơn bố trí đèn học và ổ cắm thuận tiện.',
    imageUrl: `${BASE}src/assets/images/room_c3_study_1796316264330.jpg`,
    alt: 'Minh họa Phòng tự học C3',
    aspectClass: 'aspect-[4/3]',
    isConceptPlaceholder: true,
  },
  {
    id: 'gallery-b2',
    title: 'Phòng tự học B2',
    category: 'Không gian học',
    caption: 'Minh họa Phòng B2 kết hợp giữa bàn cá nhân ven cửa sổ và booth thảo luận nhỏ.',
    imageUrl: `${BASE}src/assets/images/room_b2_study_1796316360657.jpg`,
    alt: 'Minh họa Phòng tự học B2',
    aspectClass: 'aspect-[4/3]',
    isConceptPlaceholder: true,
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

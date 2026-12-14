import type { ServiceType } from '../utils/pricing';

export type ServiceCategory = 'all' | 'wide_format' | 'specialty' | 'maintenance';

export interface ShopService {
  id: string;
  index: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  highlights: string[];
  specLine: string;
  estimatorService: ServiceType;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  isGoldHighlight?: boolean;
}

export interface CustomerStory {
  id: string;
  name: string;
  role: string;
  organization: string;
  serviceUsed: string;
  outcome: string;
  quote: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: 'gold' | 'wide' | 'color' | 'shop';
  categoryLabel: string;
}

export const SHOP_INFO = {
  name: 'Ngọc Thảo Printing',
  address: '144 Lê Đức Thọ, P. AN NHƠN, TP.HCM',
  shortAddress: '144 Lê Đức Thọ, P. AN NHƠN, TP.HCM',
  phoneRaw: '0979055076',
  phoneDisplay: '0979 055 076',
  telHref: 'tel:0979055076',
  zaloHref: 'https://zalo.me/0979055076',
  zaloAccountName: 'Trần Duy Ngọc',
  zaloQrImage:
    '/assets/aistudio/1797064491398_5935726281016930425_5935726281016930425_daa333cccfb1549e45756e54324e8320_40508f89.jpg',
  christmasBannerImage: '/src/assets/images/christmas_event_banner_1797065186625.jpg',
  messengerHref: 'https://www.facebook.com/profile.php?id=61593168712122',
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=144+L%C3%AA+%C4%90%E1%BB%A9c+Th%E1%BB%8D,+P.+An+Nh%C6%A1n,+TP.HCM',
  hours: '07:30 – 21:00 (Thứ 2 – Chủ Nhật)',
  priceLabel: 'Giá: Liên hệ',
  logoMark: '/assets/aistudio/LOGO_2fc656c6.jpg',
  companyBanner: '/assets/aistudio/LOGO_V____A_CH__f89487c9.jpg',
  heroImage:
    '/assets/aistudio/1797051322867_5935726281016930425_5935726281016930425_89088455c388c59ab5dc438bd0f0ab3b_41212421.jpg',
  photocopyImage:
    '/assets/aistudio/1797051313841_5935726281016930425_5935726281016930425_8be6cfb4308902d43fa26799fe731d10_2e072340.jpg',
  colorPrintImage:
    '/assets/aistudio/1797051324177_5935726281016930425_5935726281016930425_d9b354c6c4972511a7efea21cacf0384_63681737.jpg',
  wideFormatImage:
    '/assets/aistudio/1797051324560_5935726281016930425_5935726281016930425_9e4445096fe8cafff92502b139ab7f87_4971a78e.jpg',
  blueprintStackImage:
    '/assets/aistudio/1797051328483_5935726281016930425_5935726281016930425_1993266ae0638dc0220af62f3a09e015_ad59ad4b.jpg',
  goldFoilImage:
    '/assets/aistudio/1797051306709_5935726281016930425_5935726281016930425_edca2c3cd495c8470ad4280e6066601a_a148e81c.jpg',
  goldMachineImage:
    '/assets/aistudio/1797051303799_5935726281016930425_5935726281016930425_32810ad87065927b47f4b08dcfef71ba_9406cdaf.jpg',
  goldStampingLiveImage:
    '/assets/aistudio/1797051314448_5935726281016930425_5935726281016930425_6c493292121d31a16dd315ac69982027_a12754c8.jpg',
  goldThesisStackImage:
    '/assets/aistudio/1797051298477_5935726281016930425_5935726281016930425_eda79568115efa19bd473a05b92be1fb_1e4e5a2d.jpg',
  printerRepairImage: '/src/assets/images/service_printer_repair_1796932217995.jpg',
  invoiceBooksImage: '/src/assets/images/service_invoice_books_1797007833011.jpg',
} as const;

export const SHOP_SERVICES: ShopService[] = [
  {
    id: 'photocopy',
    index: '01',
    title: 'Photocopy Khổ Giấy A4 – A0',
    category: 'wide_format',
    categoryLabel: 'In ấn & Khổ lớn',
    summary:
      'Sao chụp tốc độ cao từ tài liệu văn phòng, giáo trình, hồ sơ đấu thầu đến bản vẽ kỹ thuật khổ lớn A2, A1, A0 sắc nét từng đường mảnh.',
    highlights: [
      'Đủ khổ giấy tiêu chuẩn ISO: A4, A3, A2, A1, A0 luôn sẵn kho tại tiệm',
      'Giấy định lượng chuẩn 70gsm – 100gsm, không kẹt hay lem mực',
      'Hỗ trợ đóng gáy xoắn, bấm kim giữa, đóng cuốn giao tận nơi',
    ],
    specLine: 'A4 · A3 · A2 · A1 · A0 / Đen trắng tốc độ cao',
    estimatorService: 'photocopy',
    image: SHOP_INFO.photocopyImage,
    imageAlt: 'Kho cuộn giấy khổ lớn A0–A1 và máy photocopy công suất cao tại Ngọc Thảo Printing',
    featured: true,
  },
  {
    id: 'color-bw-print',
    index: '02',
    title: 'In Màu & In Đen Trắng A4 – A0',
    category: 'wide_format',
    categoryLabel: 'In ấn & Khổ lớn',
    summary:
      'In trực tiếp từ file PDF, Word, AutoCAD, Revit, Corel với màu sắc trung thực, độ phủ mực đều cho bản vẽ kiến trúc, catalogue và tờ rơi.',
    highlights: [
      'In bản vẽ AutoCAD A0–A2 đúng tỷ lệ, nét đậm nhạt rõ ràng',
      'In laser màu A4–A3 trên giấy Fort, Couche, tờ rơi, brochure dự án',
      'Nhận file trực tuyến qua Zalo hoặc Messenger, in xong ghé lấy ngay',
    ],
    specLine: 'A4 – A0 / Laser màu & Plotter CAD chuyên dụng',
    estimatorService: 'print_color',
    image: SHOP_INFO.colorPrintImage,
    imageAlt: 'Thành phẩm in màu tờ rơi, brochure số lượng lớn sắc nét tại Ngọc Thảo Printing',
    featured: true,
  },
  {
    id: 'scan',
    index: '03',
    title: 'Scan Khổ Giấy A4 – A0',
    category: 'wide_format',
    categoryLabel: 'Số hóa tài liệu',
    summary:
      'Quét số hóa tài liệu, hợp đồng và bản vẽ khổ lớn từ A4 đến A0 sang định dạng PDF, JPG, TIFF độ phân giải cao, giữ nguyên dấu mộc và đường nét.',
    highlights: [
      'Scan bản vẽ khổ lớn A0 – A1 liền mạch, không ghép nối thủ công',
      'Scan tự động hàng loạt tập tài liệu hai mặt trong vài phút',
      'Gửi file ngay qua Zalo, Email hoặc chép USB miễn phí',
    ],
    specLine: 'A4 – A0 / Độ phân giải 300–600 DPI · PDF / JPG',
    estimatorService: 'scan',
    image: SHOP_INFO.wideFormatImage,
    imageAlt: 'Bản vẽ kỹ thuật thi công khổ lớn A0–A1 in và scan sắc nét tại xưởng',
  },
  {
    id: 'invoice',
    index: '04',
    title: 'In Hóa Đơn 1 Liên & Nhiều Liên',
    category: 'specialty',
    categoryLabel: 'Ấn phẩm kinh doanh',
    summary:
      'Thiết kế và in phiếu thu, phiếu xuất kho, hóa đơn bán lẻ 1 liên, 2 liên, 3 liên giấy carbonless tự hằn nét, đóng cuốn có răng cưa xé gọn.',
    highlights: [
      'Hóa đơn 1 liên (giấy Fort) & nhiều liên (2 liên, 3 liên Carbonless)',
      'Đánh số nhảy liên tục, đóng quyển 50 – 100 tờ chắc chắn',
      'Hỗ trợ bố cục logo, thông tin cửa hàng theo yêu cầu',
    ],
    specLine: '1 liên · 2 liên · 3 liên / A5 · A4 · Đánh số nhảy',
    estimatorService: 'invoice',
  },
  {
    id: 'gold-foil-cover',
    index: '05',
    title: 'Làm Bìa Mạ Vàng Lấy Ngay',
    category: 'specialty',
    categoryLabel: 'Dịch vụ đặc biệt',
    summary:
      'Dịch vụ mũi nhọn tại Ngọc Thảo Printing: trực tiếp đóng bìa cứng ép kim nhũ vàng trên hệ thống máy ép kỹ thuật số cho luận văn, đồ án, menu và hồ sơ doanh nghiệp.',
    highlights: [
      'Lấy ngay sau 15 – 30 phút trực tiếp tại xưởng, không chờ qua ngày',
      'Chữ nhũ vàng ánh kim sắc cạnh, hỗ trợ ép nhũ nhiều màu & bo góc đồng',
      'Đủ 4 màu bìa thực tế: Xanh dương đậm, Xanh rêu, Đỏ đô, Đỏ tươi',
    ],
    specLine: 'Lấy ngay tại chỗ / Máy ép nhũ kỹ thuật số · Đóng keo nhiệt',
    estimatorService: 'gold_cover',
    image: SHOP_INFO.goldFoilImage,
    imageAlt: '4 tông màu bìa cứng mạ vàng thực tế tại Ngọc Thảo Printing: Xanh dương, Xanh rêu, Đỏ đô, Đỏ tươi',
    featured: true,
    isGoldHighlight: true,
  },
  {
    id: 'printer-service',
    index: '06',
    title: 'Nạp Mực & Sửa Chữa Máy In',
    category: 'maintenance',
    categoryLabel: 'Kỹ thuật máy in',
    summary:
      'Nạp mực máy in laser trắng đen, máy in màu và sửa chữa các lỗi kẹt giấy, mờ chữ, báo lỗi trống/chip cho hộ gia đình và văn phòng khu vực Gò Vấp.',
    highlights: [
      'Mực nạp chất lượng cao cho bản in đậm đều, bảo vệ trống (drum)',
      'Khắc phục lỗi Canon, HP, Brother, Epson nhanh gọn, báo giá trước khi làm',
      'Có kỹ thuật viên hỗ trợ tận nơi khu vực Lê Đức Thọ & quận Gò Vấp',
    ],
    specLine: 'HP · Canon · Brother · Epson / Kiểm tra & bảo hành rõ ràng',
    estimatorService: 'printer_service',
    image: SHOP_INFO.printerRepairImage,
    imageAlt: 'Kỹ thuật viên đang nạp mực và bảo dưỡng máy in văn phòng',
    featured: true,
  },
];

export const REAL_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-gold-machines',
    src: '/assets/aistudio/1797051303799_5935726281016930425_5935726281016930425_32810ad87065927b47f4b08dcfef71ba_9406cdaf.jpg',
    title: 'Hệ thống 2 máy ép kim kỹ thuật số Audley',
    caption: 'Ép nhũ vàng trực tiếp tại tiệm, xử lý nhanh các đơn luận văn lấy liền và đơn số lượng lớn.',
    category: 'gold',
    categoryLabel: 'Bìa mạ vàng & Máy ép',
  },
  {
    id: 'gal-gold-iuh',
    src: '/assets/aistudio/1797051314448_5935726281016930425_5935726281016930425_6c493292121d31a16dd315ac69982027_a12754c8.jpg',
    title: 'Ép nhũ vàng khóa luận ĐH Công nghiệp TP.HCM',
    caption: 'Cận cảnh đường nhũ vàng sắc nét, logo trường và dòng chữ thẳng hàng trên bìa cứng xanh.',
    category: 'gold',
    categoryLabel: 'Bìa mạ vàng & Máy ép',
  },
  {
    id: 'gal-gold-menu',
    src: '/assets/aistudio/1797051304273_5935726281016930425_5935726281016930425_5fe414775db7677584cf295e304467b2_e830259a.jpg',
    title: 'Bìa menu & hồ sơ cao cấp mạ vàng bo góc đồng',
    caption: 'Gia công bìa cứng đỏ đô ép chữ vàng ánh kim kèm nẹp 4 góc kim loại sang trọng.',
    category: 'gold',
    categoryLabel: 'Bìa mạ vàng & Máy ép',
  },
  {
    id: 'gal-wide-blueprint',
    src: '/assets/aistudio/1797051324560_5935726281016930425_5935726281016930425_9e4445096fe8cafff92502b139ab7f87_4971a78e.jpg',
    title: 'Bản vẽ thi công khổ lớn A0–A1 đúng tỷ lệ',
    caption: 'Đường nét kỹ thuật mảnh rõ ràng, đầy đủ khung tên và thông số bản vẽ công trình.',
    category: 'wide',
    categoryLabel: 'Bản vẽ A0–A4',
  },
  {
    id: 'gal-wide-bound',
    src: '/assets/aistudio/1797051328483_5935726281016930425_5935726281016930425_1993266ae0638dc0220af62f3a09e015_ad59ad4b.jpg',
    title: 'Hồ sơ bản vẽ hoàn công đóng gáy thành phẩm',
    caption: 'In bản vẽ khổ lớn, bấm đóng gáy băng keo màu xanh gọn gàng kèm bìa bóng kính bảo vệ.',
    category: 'wide',
    categoryLabel: 'Bản vẽ A0–A4',
  },
  {
    id: 'gal-wide-delivery',
    src: '/assets/aistudio/1797051315785_5935726281016930425_5935726281016930425_c3ce8522a596c51200f7af5ff81dfe3a_09d536c0.jpg',
    title: 'Giao nhanh bộ bản vẽ công trình số lượng lớn',
    caption: 'Sẵn sàng in gấp và giao tận công trình các tập bản vẽ A0–A1 cuộn và gấp theo yêu cầu.',
    category: 'wide',
    categoryLabel: 'Bản vẽ A0–A4',
  },
  {
    id: 'gal-color-brochure',
    src: '/assets/aistudio/1797051324177_5935726281016930425_5935726281016930425_d9b354c6c4972511a7efea21cacf0384_63681737.jpg',
    title: 'In màu brochure & tờ rơi dự án sắc nét',
    caption: 'Màu in rực rỡ, cắt xén phẳng đẹp cho các đơn hàng quảng cáo và giới thiệu dự án.',
    category: 'color',
    categoryLabel: 'In màu & Photocopy',
  },
  {
    id: 'gal-color-booklets',
    src: '/assets/aistudio/1797051323912_5935726281016930425_5935726281016930425_d50e72e475e2c045c3faf204ca3f4275_7a6bef0d.jpg',
    title: 'Photocopy & đóng cuốn đề cương số lượng lớn',
    caption: 'Đóng gói phân loại cẩn thận từng lô giáo trình, tài liệu ôn tập cho trường học và trung tâm.',
    category: 'color',
    categoryLabel: 'In màu & Photocopy',
  },
  {
    id: 'gal-color-trunk',
    src: '/assets/aistudio/1797051306263_5935726281016930425_5935726281016930425_43de5e23292e168a50d963b7b540a8da_e9865f19.jpg',
    title: 'Bàn giao đơn hàng tài liệu tận nơi bằng ô tô',
    caption: 'Đáp ứng tiến độ các đơn photocopy và đóng cuốn số lượng lớn cho trường học, doanh nghiệp.',
    category: 'color',
    categoryLabel: 'In màu & Photocopy',
  },
  {
    id: 'gal-shop-front',
    src: '/assets/aistudio/1797051322867_5935726281016930425_5935726281016930425_89088455c388c59ab5dc438bd0f0ab3b_41212421.jpg',
    title: 'Mặt tiền cửa hàng rộng rãi trên đường Lê Đức Thọ',
    caption: 'Vị trí mặt tiền dễ tìm tại Gò Vấp, có chỗ đậu xe tiện lợi cho khách ghé lấy ngay.',
    category: 'shop',
    categoryLabel: 'Xưởng & Thành phẩm',
  },
  {
    id: 'gal-shop-rolls',
    src: '/assets/aistudio/1797051313841_5935726281016930425_5935726281016930425_8be6cfb4308902d43fa26799fe731d10_2e072340.jpg',
    title: 'Kho giấy cuộn A0–A1 & máy photocopy công suất cao',
    caption: 'Luôn dự trữ sẵn hàng chục cuộn giấy khổ lớn để chạy liên tục không gián đoạn tiến độ.',
    category: 'shop',
    categoryLabel: 'Xưởng & Thành phẩm',
  },
  {
    id: 'gal-shop-corporate-cover',
    src: '/assets/aistudio/1797051308814_5935726281016930425_5935726281016930425_0b7bdf949196c7ef80633e3f586a4818_31ce6a89.jpg',
    title: 'Bìa hồ sơ doanh nghiệp ép nhũ 2 màu vàng – đỏ',
    caption: 'Nhận thiết kế và ép logo dự án bất động sản, hồ sơ bàn giao căn hộ, sổ lưu niệm theo yêu cầu.',
    category: 'shop',
    categoryLabel: 'Xưởng & Thành phẩm',
  },
];

export const PAPER_SCALE_SPECS = [
  { size: 'A0', dimensions: '841 × 1189 mm', note: 'Bản vẽ quy hoạch, phối cảnh khổ đại' },
  { size: 'A1', dimensions: '594 × 841 mm', note: 'Bản vẽ kiến trúc, kết cấu công trình' },
  { size: 'A2', dimensions: '420 × 594 mm', note: 'Bản vẽ thi công, poster kỹ thuật' },
  { size: 'A3', dimensions: '297 × 420 mm', note: 'Hồ sơ bản vẽ gấp đôi, bảng biểu lớn' },
  { size: 'A4', dimensions: '210 × 297 mm', note: 'Luận văn, hợp đồng, giáo trình, hồ sơ' },
] as const;

export const CUSTOMER_STORIES: CustomerStory[] = [
  {
    id: 'story-1',
    name: 'Nguyễn Minh Quân',
    role: 'Sinh viên năm cuối Kỹ thuật Xây dựng',
    organization: 'Khu vực Gò Vấp',
    serviceUsed: 'Bìa mạ vàng lấy ngay & In bản vẽ A1',
    outcome: 'Hoàn thiện 3 cuốn luận văn + 12 bản vẽ A1 trong 45 phút',
    quote:
      'Sát giờ nộp đồ án tốt nghiệp mới phát hiện sai mục lục, mang qua 144 Lê Đức Thọ chỉnh sửa rồi đóng lại bìa mạ vàng lấy liền chỉ mất 25 phút. Chữ nhũ ép rất nét và thẳng hàng.',
  },
  {
    id: 'story-2',
    name: 'Trần Thu Hằng',
    role: 'Quản lý văn phòng',
    organization: 'Công ty Thiết kế Nội thất An Gia, Gò Vấp',
    serviceUsed: 'In CAD A0–A1 & Nạp mực máy in định kỳ',
    outcome: 'Tiết kiệm 30% thời gian chuẩn bị hồ sơ thầu mỗi tuần',
    quote:
      'Bên mình thường gửi file CAD qua Zalo buổi sáng rồi ghé lấy hồ sơ A1 đóng tập đi gặp chủ đầu tư. Khi máy in công ty hết mực hay kẹt giấy cũng gọi tiệm sang xử lý rất nhanh.',
  },
  {
    id: 'story-3',
    name: 'Lê Hoàng Phúc',
    role: 'Chủ cửa hàng vật tư điện nước',
    organization: 'Đường Lê Đức Thọ, Gò Vấp',
    serviceUsed: 'In hóa đơn 2 liên carbonless',
    outcome: 'In 50 cuốn hóa đơn đánh số nhảy giao trong 48 giờ',
    quote:
      'Hóa đơn 2 liên viết rất ăn mực, đường răng cưa xé dễ không bị rách liên lưu. Tiệm lưu sẵn mẫu nên lần sau chỉ cần nhắn Zalo là in lại ngay.',
  },
];

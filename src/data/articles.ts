import type { ServiceType } from '../utils/pricing';
import { SHOP_INFO } from './shop';

export type ArticleKind = 'news' | 'guide';

export interface ArticleSectionBlock {
  heading: string;
  body: string;
  checklist?: string[];
}

export interface SeoArticle {
  slug: string;
  kind: ArticleKind;
  topicLabel: string;
  title: string;
  seoDescription: string;
  excerpt: string;
  publishedAt: string;
  publishedDisplay: string;
  readTimeMinutes: number;
  keywords: string[];
  relatedService: ServiceType;
  relatedServiceCta: string;
  image?: string;
  imageAlt?: string;
  sections: ArticleSectionBlock[];
  howToSteps?: { name: string; text: string }[];
}

export interface LocalFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SEO_ARTICLES: SeoArticle[] = [
  // --- TIN TỨC (NEWS) ---
  {
    slug: 'dich-vu-scan-ban-ve-a0-a4-so-hoa-ho-so-lay-ngay-go-vap',
    kind: 'news',
    topicLabel: 'Tin dịch vụ Gò Vấp',
    title: 'Dịch vụ Scan bản vẽ A0–A4 & số hóa hồ sơ hoàn công lấy ngay tại Gò Vấp',
    seoDescription:
      'Ngọc Thảo Printing 144 Lê Đức Thọ, P. AN NHƠN, TP.HCM nhận scan màu bản vẽ A0–A4, số hóa hồ sơ hoàn công, xuất PDF sắc nét độ phân giải cao lấy ngay trong ngày.',
    excerpt:
      'Hỗ trợ scan màu và đen trắng đủ khổ giấy từ A4 đến bản vẽ công trình A0, giữ nguyên dấu mộc đỏ và chữ ký tươi, xuất file PDF/JPEG gửi ngay qua Zalo hoặc USB.',
    publishedAt: '2026-12-11',
    publishedDisplay: '11/12/2026',
    readTimeMinutes: 4,
    keywords: [
      'scan bản vẽ A0 Gò Vấp',
      'scan khổ lớn A0–A4 Lê Đức Thọ',
      'số hóa hồ sơ hoàn công Gò Vấp',
      'scan tài liệu lấy ngay',
    ],
    relatedService: 'scan',
    relatedServiceCta: 'Liên hệ báo giá Scan A4–A0',
    image: SHOP_INFO.blueprintStackImage,
    imageAlt: 'Tập bản vẽ kỹ thuật khổ lớn A0–A4 được xử lý và đóng tập tại Ngọc Thảo Printing 144 Lê Đức Thọ, P. AN NHƠN, TP.HCM',
    sections: [
      {
        heading: 'Vì sao doanh nghiệp và nhà thầu tại Gò Vấp cần scan bản vẽ khổ lớn A0–A4?',
        body: 'Trong các dự án xây dựng, kiến trúc và thủ tục hành chính quanh khu vực Gò Vấp, bản vẽ hoàn công có dấu mộc đỏ, hợp đồng gốc và sổ hồng thường cần lưu trữ điện tử hoặc nộp trực tuyến. Việc chụp bằng điện thoại dễ bị méo góc, đổ bóng và mờ thông số kỹ thuật — giải pháp tối ưu là dùng máy scan chuyên dụng khổ lớn chuẩn ISO.',
      },
      {
        heading: 'Ưu điểm dịch vụ scan lấy ngay tại Ngọc Thảo Printing – 144 Lê Đức Thọ',
        body: 'Xưởng trang bị máy scan cuộn khổ rộng kết hợp máy scan nạp tự động (ADF) tốc độ cao cho tập tài liệu A4–A3, giúp khách hàng hoàn tất số hóa ngay trong một lần ghé tiệm:',
        checklist: [
          'Hỗ trợ scan màu lẫn đen trắng trọn bộ khổ giấy: A4, A3, A2, A1 và A0',
          'Tái tạo trung thực dấu mộc đỏ, chữ ký tươi và đường nét kỹ thuật siêu mảnh',
          'Tự động gộp nhiều trang thành 1 file PDF chuẩn nộp hồ sơ thầu hoặc tách từng file JPEG/TIFF',
          'Bàn giao file nhanh trực tiếp qua Zalo 0979 055 076, Email, Google Drive hoặc chép USB tại chỗ',
        ],
      },
      {
        heading: 'Nên chọn độ phân giải (DPI) nào khi scan hồ sơ?',
        body: 'Chọn đúng độ phân giải giúp bản scan vừa rõ chữ vừa có dung lượng nhẹ dễ tải lên cổng dịch vụ công:',
        checklist: [
          '200 DPI: Phù hợp scan tập tài liệu văn bản A4 số lượng lớn để lưu trữ nội bộ nhẹ dung lượng',
          '300 DPI: Tiêu chuẩn vàng cho hồ sơ hoàn công, hợp đồng pháp lý, chứng từ có dấu đỏ và hồ sơ dự thầu',
          '600 DPI: Dành cho bản vẽ chi tiết tỷ lệ nhỏ, tranh ảnh màu hoặc tài liệu cũ cần phóng to về sau',
        ],
      },
      {
        heading: 'Cam kết bảo mật tài liệu & hỗ trợ nhanh khu vực Gò Vấp',
        body: 'Mọi bộ hồ sơ giấy được kiểm đếm rõ ràng trước và sau khi scan, giữ phẳng không làm nhăn bản gốc. Sau khi bạn xác nhận đã nhận đủ file, dữ liệu tạm trên máy trạm được xóa sạch theo yêu cầu. Liên hệ ngay hotline 0979 055 076 hoặc ghé 144 Lê Đức Thọ, P. AN NHƠN, TP.HCM để được ưu tiên xử lý lấy liền.',
      },
    ],
  },
  {
    slug: 'bang-gia-photocopy-in-ban-ve-a0-a4-go-vap',
    kind: 'news',
    topicLabel: 'Tin dịch vụ Gò Vấp',
    title: 'Dịch vụ Photocopy & In bản vẽ A4–A0 lấy ngay tại Lê Đức Thọ, Gò Vấp',
    seoDescription:
      'Ngọc Thảo Printing 144 Lê Đức Thọ, P. AN NHƠN, TP.HCM nhận photocopy, in màu và đen trắng khổ giấy A4–A0 lấy ngay. Giá: Liên hệ trực tiếp Zalo 0979 055 076 để nhận ưu đãi theo số lượng.',
    excerpt:
      'Tổng hợp dịch vụ in ấn khổ lớn A0–A2 cho công trình, hồ sơ thầu và tài liệu học tập A4–A3 lấy nhanh trong ngày, báo giá trực tiếp theo từng đơn hàng.',
    publishedAt: '2026-12-08',
    publishedDisplay: '08/12/2026',
    readTimeMinutes: 4,
    keywords: [
      'photocopy Gò Vấp',
      'in bản vẽ A0 Lê Đức Thọ',
      'in màu A4–A0 Gò Vấp',
      'Ngọc Thảo Printing',
    ],
    relatedService: 'print_color',
    relatedServiceCta: 'Liên hệ báo giá in A4–A0',
    image: SHOP_INFO.photocopyImage,
    imageAlt: 'Máy photocopy công nghiệp và giấy cuộn khổ lớn A0–A4 tại xưởng Ngọc Thảo Printing 144 Lê Đức Thọ, P. AN NHƠN, TP.HCM',
    sections: [
      {
        heading: 'Nhu cầu in bản vẽ A0–A2 và hồ sơ lấy nhanh quanh trục Lê Đức Thọ',
        body: 'Khu vực đường Lê Đức Thọ, Phan Văn Trị và Nguyễn Oanh (P. An Nhơn, TP.HCM) tập trung nhiều văn phòng thiết kế xây dựng, nhà thầu thi công và sinh viên đại học. Thay vì phải mang file đi xa, khách hàng có thể gửi trực tiếp bản vẽ PDF hoặc AutoCAD qua Zalo 0979 055 076 để xưởng triển khai in ngay.',
        checklist: [
          'Hỗ trợ trọn bộ khổ giấy tiêu chuẩn ISO: A4, A3, A2, A1 và A0',
          'Kiểm tra nhanh nét vẽ, tỷ lệ khung tên trước khi xuất giấy',
          'Nhận in màu lẫn in đen trắng, gấp bản vẽ và đóng tập hồ sơ hoàn chỉnh',
        ],
      },
      {
        heading: 'Chính sách báo giá linh hoạt cho sinh viên và văn phòng Gò Vấp',
        body: 'Giá: Liên hệ trực tiếp theo quy cách giấy, độ phủ mực và số lượng bản in thực tế. Với đơn hàng photocopy tài liệu số lượng lớn hoặc hồ sơ bản vẽ định kỳ của công ty, tiệm luôn có mức ưu đãi riêng, hỗ trợ xuất phiếu đầy đủ và lưu sẵn thông số in để lần sau chỉ mất 10 phút nhận hàng.',
      },
    ],
  },
  {
    slug: 'lam-bia-ma-vang-luan-van-lay-ngay-mua-tot-nghiep',
    kind: 'news',
    topicLabel: 'Ưu đãi sinh viên',
    title: 'Đóng bìa mạ vàng luận văn lấy ngay trong 15–30 phút cho sinh viên khu vực Gò Vấp',
    seoDescription:
      'Dịch vụ làm bìa cứng mạ vàng lấy ngay tại 144 Lê Đức Thọ, P. AN NHƠN, TP.HCM cho sinh viên bảo vệ khóa luận, đồ án tốt nghiệp. Chữ nhũ sắc nét, đủ màu đỏ đô, xanh navy.',
    excerpt:
      'Không cần gửi xưởng chờ qua đêm vào sát hạn nộp khóa luận — Ngọc Thảo Printing ép nhũ vàng nhiệt và đóng keo gáy vuông lấy liền ngay tại tiệm.',
    publishedAt: '2026-12-03',
    publishedDisplay: '03/12/2026',
    readTimeMinutes: 3,
    keywords: [
      'làm bìa mạ vàng lấy ngay',
      'đóng bìa cứng luận văn Gò Vấp',
      'ép kim nhũ vàng Lê Đức Thọ',
    ],
    relatedService: 'gold_cover',
    relatedServiceCta: 'Liên hệ báo giá bìa mạ vàng',
    image: SHOP_INFO.goldThesisStackImage,
    imageAlt: 'Lô luận văn tốt nghiệp đóng bìa cứng mạ vàng thực tế tại xưởng Ngọc Thảo Printing',
    sections: [
      {
        heading: 'Giải quyết nỗi lo sát giờ nộp đồ án tốt nghiệp',
        body: 'Nhiều sinh viên sau khi chỉnh sửa nhận xét từ giảng viên hướng dẫn thường chỉ còn vài tiếng trước hạn nộp hội đồng. Nhờ hệ thống máy ép kim và đóng gáy keo nhiệt đặt trực tiếp tại 144 Lê Đức Thọ, P. AN NHƠN, TP.HCM, mỗi cuốn luận văn hoàn thiện chỉ mất từ 15 đến 30 phút.',
        checklist: [
          'Bốn tông màu bìa chuẩn trường đại học: Đỏ đô, Đỏ tươi, Xanh dương/Navy, Xanh lá',
          'Ép nhũ vàng đồng bộ cả mặt bìa chính và gáy sách thẳng hàng',
          'Giá: Liên hệ trực tiếp qua Zalo 0979 055 076 — có ưu đãi riêng cho nhóm sinh viên và lớp đặt nhiều cuốn',
        ],
      },
      {
        heading: 'Gửi file trước qua Zalo để rút ngắn thời gian chờ',
        body: 'Bạn chỉ cần gửi file PDF ruột luận văn và trang bìa qua Zalo 0979 055 076 kèm ghi chú màu bìa, tiệm sẽ kiểm tra lỗi nhảy trang và chuẩn bị sẵn để bạn ghé lấy trong đúng một lần di chuyển.',
      },
    ],
  },
  {
    slug: 'dat-in-hoa-don-1-lien-nhieu-lien-cho-shop-go-vap',
    kind: 'news',
    topicLabel: 'Ấn phẩm kinh doanh',
    title: 'Nên chọn in hóa đơn 1 liên hay 2–3 liên carbonless cho cửa hàng tại Gò Vấp?',
    seoDescription:
      'So sánh chi phí và công năng giữa hóa đơn 1 liên giấy Fort và hóa đơn 2–3 liên carbonless tự in. Tư vấn quy cách đóng cuốn đánh số nhảy tại Ngọc Thảo Printing.',
    excerpt:
      'Phân tích ưu nhược điểm từng loại hóa đơn bán lẻ, phiếu xuất kho và biên nhận để chủ shop chọn đúng quy cách tiết kiệm chi phí vận hành.',
    publishedAt: '2026-11-26',
    publishedDisplay: '26/11/2026',
    readTimeMinutes: 4,
    keywords: [
      'in hóa đơn 1 liên Gò Vấp',
      'in hóa đơn nhiều liên carbonless',
      'in phiếu thu chi Lê Đức Thọ',
    ],
    relatedService: 'invoice',
    relatedServiceCta: 'Liên hệ báo giá in hóa đơn',
    image: SHOP_INFO.invoiceBooksImage,
    imageAlt: 'Các cuốn hóa đơn bán lẻ 1 liên và 2–3 liên giấy carbonless đánh số nhảy tại Ngọc Thảo Printing',
    sections: [
      {
        heading: 'Khi nào nên chọn hóa đơn 1 liên giấy Fort?',
        body: 'Hóa đơn 1 liên phù hợp với cửa hàng nhỏ, quán ăn hoặc tiệm dịch vụ không cần lưu cuống đối soát nhiều bộ phận. Ưu điểm là chi phí thấp, giấy Fort dày dễ viết bằng mọi loại bút bi và có thể đóng quyển 100 tờ nhỏ gọn khổ A5 hoặc A6.',
      },
      {
        heading: 'Lợi thế của hóa đơn 2 liên và 3 liên giấy Carbonless',
        body: 'Với cửa hàng vật tư, gara, xưởng sản xuất hoặc shop giao hàng cần lưu đối chiếu doanh thu và kho, giấy carbonless tự hằn chữ xuống liên hồng (giao khách) và liên vàng (lưu kho/kế toán) mà không cần lót giấy than. Tiệm hỗ trợ đánh số nhảy liên tục và cấn răng cưa xé gọn.',
        checklist: [
          'Hóa đơn 2 liên: 1 liên trắng lưu cuống + 1 liên hồng giao khách',
          'Hóa đơn 3 liên: thêm liên vàng cho bộ phận giao nhận hoặc kế toán',
          'Lưu sẵn file thiết kế logo cửa hàng cho các đợt tái bản nhanh',
        ],
      },
    ],
  },

  // --- HƯỚNG DẪN KỸ THUẬT (TECHNICAL GUIDES) ---
  {
    slug: 'huong-dan-chuan-file-in-mau-cmyk-300dpi-khong-lech-mau',
    kind: 'guide',
    topicLabel: 'Kỹ thuật in màu',
    title: 'Hướng dẫn chuẩn hóa file in màu CMYK & 300 DPI khổ A4–A0 không bị lệch màu, vỡ nét',
    seoDescription:
      'Hướng dẫn 4 bước chuyển hệ màu RGB sang CMYK, kiểm tra độ phân giải 300 DPI, chừa lề xén Bleed 3mm và xuất PDF chuẩn in màu A4–A0 sắc nét, đúng tông.',
    excerpt:
      'Quy trình chuẩn hóa hệ màu CMYK, độ phân giải hình ảnh và vùng chừa lề xén (Bleed) giúp catalogue, poster, bản vẽ phối cảnh in ra đúng tông màu như thiết kế.',
    publishedAt: '2026-12-11',
    publishedDisplay: '11/12/2026',
    readTimeMinutes: 5,
    keywords: [
      'hướng dẫn xuất file in màu CMYK',
      'in màu không bị lệch màu',
      'chuẩn 300 DPI và chừa lề Bleed',
      'in màu A4–A0 Gò Vấp',
    ],
    relatedService: 'print_color',
    relatedServiceCta: 'Liên hệ báo giá in màu A4–A0',
    sections: [
      {
        heading: 'Tại sao file nhìn rực rỡ trên màn hình nhưng in ra lại bị xỉn màu?',
        body: 'Màn hình máy tính và điện thoại hiển thị bằng hệ màu ánh sáng phát xạ RGB (đỏ – lục – lam) nên các tông xanh neon, cam tươi trông rất sáng. Trong khi đó, máy in màu công nghiệp sử dụng hệ mực CMYK (Cyan – Magenta – Yellow – Black). Nếu gửi trực tiếp file RGB, máy in sẽ tự quy đổi màu khiến bản in sẫm hoặc lệch sắc so với bản thiết kế gốc.',
      },
      {
        heading: '4 thông số kỹ thuật bắt buộc kiểm tra trước khi gửi file in màu',
        body: 'Áp dụng đúng 4 nguyên tắc dưới đây trên Photoshop, Illustrator, Canva hoặc CorelDRAW sẽ giúp bản in màu khổ A4–A0 đạt độ sắc nét và đồng nhất cao nhất:',
        checklist: [
          'Hệ màu CMYK: Chuyển Color Mode sang CMYK (khuyến nghị profile Coated FOGRA39) ngay từ bước tạo file mới',
          'Độ phân giải (Resolution): Giữ tối thiểu 300 DPI cho tờ rơi, hồ sơ năng lực A4–A3; từ 150–200 DPI ở đúng kích thước thật cho poster, bản vẽ phối cảnh A2–A0',
          'Lề xén Bleed & vùng an toàn: Kéo nền tràn ra ngoài mép cắt 3 mm (Bleed) và đặt toàn bộ chữ, logo cách mép cắt vào trong ít nhất 5 mm để không bị xén phạm',
          'Khóa font chữ: Chuyển toàn bộ chữ sang đường cong (Create Outlines / Convert to Curves) và xuất định dạng PDF/X-1a:2001 để tránh lỗi nhảy font khi mở trên máy khác',
        ],
      },
      {
        heading: 'Gợi ý chọn loại giấy để màu in lên đẹp và tiết kiệm nhất',
        body: 'Chất liệu giấy ảnh hưởng trực tiếp tới độ tươi của mực in. Với tài liệu họp, biểu đồ và bản vẽ kỹ thuật màu, giấy Fort 80–100 gsm cho chữ sắc nét và dễ ghi chú bằng bút. Với bìa hồ sơ năng lực, menu, poster hoặc tờ rơi cần màu rực và bóng mịn, giấy Couche định lượng 150–300 gsm sẽ giúp hình ảnh nổi khối hơn hẳn.',
      },
      {
        heading: 'In thử kiểm tra màu trực tiếp tại 144 Lê Đức Thọ, P. AN NHƠN, TP.HCM',
        body: 'Với các đơn in màu số lượng lớn, bạn nên gửi trước file PDF qua Zalo 0979 055 076 hoặc ghé trực tiếp Ngọc Thảo Printing để kỹ thuật viên kiểm tra hệ màu và in thử 1 bản duyệt màu trước khi chạy hàng loạt, đảm bảo ưng ý tuyệt đối ngay từ lần in đầu tiên.',
      },
    ],
    howToSteps: [
      {
        name: 'Chuyển hệ màu tài liệu từ RGB sang CMYK',
        text: 'Thiết lập Color Mode của file thiết kế về hệ màu CMYK để căn chỉnh lại các tông màu quá chói trước khi xuất bản in.',
      },
      {
        name: 'Kiểm tra độ phân giải ảnh đạt chuẩn 300 DPI',
        text: 'Đảm bảo hình ảnh chèn vào có độ phân giải 300 DPI (với khổ A4–A3) hoặc tối thiểu 150–200 DPI ở kích thước thật (với khổ A2–A0) để không bị vỡ hạt.',
      },
      {
        name: 'Chừa lề xén Bleed 3 mm và vùng chữ an toàn 5 mm',
        text: 'Mở rộng nền thiết kế tràn mép 3 mm cho các bản in tràn lề, đồng thời giữ chữ và logo cách mép cắt tối thiểu 5 mm.',
      },
      {
        name: 'Khóa font chữ (Create Outlines) và xuất PDF chuẩn in',
        text: 'Convert toàn bộ font chữ sang đường cong, xuất file định dạng PDF/X chất lượng cao rồi gửi qua Zalo 0979 055 076 để in thử duyệt màu.',
      },
    ],
  },
  {
    slug: 'cach-xuat-file-autocad-pdf-in-a0-a1-dung-ty-le',
    kind: 'guide',
    topicLabel: 'Kỹ thuật bản vẽ CAD',
    title: 'Hướng dẫn xuất file AutoCAD sang PDF in khổ A0–A1 đúng tỷ lệ, không bị mất nét',
    seoDescription:
      'Hướng dẫn chi tiết 4 bước xuất PDF từ AutoCAD để in bản vẽ A0, A1, A2, A3 sắc nét, đúng nét đậm nhạt (CTB) và không lỗi font tiếng Việt.',
    excerpt:
      'Tránh lỗi lệch tỷ lệ, mờ nét mảnh hoặc lỗi font TCVN3 khi mang bản vẽ xây dựng đi in khổ lớn bằng quy trình xuất PDF chuẩn kỹ thuật.',
    publishedAt: '2026-12-09',
    publishedDisplay: '09/12/2026',
    readTimeMinutes: 5,
    keywords: [
      'hướng dẫn xuất PDF AutoCAD in A0',
      'in bản vẽ A1 không mất nét',
      'cài đặt nét in CTB AutoCAD',
    ],
    relatedService: 'print_color',
    relatedServiceCta: 'Liên hệ báo giá in bản vẽ A0–A1',
    sections: [
      {
        heading: 'Vì sao nên xuất PDF thay vì gửi file DWG gốc?',
        body: 'File DWG thường phụ thuộc vào bộ font SHX và bảng nét CTB riêng trên máy người vẽ. Khi xuất trực tiếp sang PDF chuẩn ISO (DWG To PDF.pc3), toàn bộ độ dày nét, màu sắc và chữ tiếng Việt được cố định hoàn toàn, đảm bảo bản in ra đúng 100% như bản xem trước.',
      },
      {
        heading: '4 bước thiết lập Plot chuẩn trước khi gửi xưởng in',
        body: 'Thực hiện lần lượt 4 bước dưới đây ngay trong hộp thoại lệnh Plot (Ctrl + P) của AutoCAD để bản vẽ A0–A1 đạt độ sắc nét cao nhất:',
        checklist: [
          'Chọn Printer/Plotter là "AutoCAD PDF (High Quality Print).pc3" thay vì máy in ảo mặc định',
          'Chọn đúng khổ giấy "ISO full bleed A0 (841 × 1189 mm)" hoặc A1 (594 × 841 mm) để không bị cắt khung tên',
          'Bỏ tick "Fit to paper" nếu cần giữ đúng tỷ lệ bản vẽ kỹ thuật (ví dụ 1:100), tích "Center the plot"',
          'Gán file Plot style table (monochrome.ctb cho in đen trắng hoặc acad.ctb cho in màu) và bấm Preview kiểm tra nét đậm nhạt',
        ],
      },
    ],
    howToSteps: [
      {
        name: 'Chọn máy in PDF chất lượng cao',
        text: 'Mở lệnh Plot (Ctrl + P) và chọn AutoCAD PDF (High Quality Print).pc3 để giữ nguyên độ nét đường mảnh.',
      },
      {
        name: 'Thiết lập khổ giấy ISO full bleed A0 hoặc A1',
        text: 'Chọn đúng kích thước ISO full bleed A0 (841x1189 mm) hoặc A1 (594x841 mm) để tránh mất lề khung tên.',
      },
      {
        name: 'Khóa tỷ lệ bản vẽ và căn giữa',
        text: 'Bỏ chọn Fit to paper, nhập đúng tỷ lệ mong muốn và tích Center the plot để bản vẽ nằm cân đối.',
      },
      {
        name: 'Gán bảng nét CTB và kiểm tra Preview',
        text: 'Chọn monochrome.ctb (đen trắng) hoặc file CTB màu của dự án, xem trước bản PDF rồi gửi qua Zalo 0979 055 076 để in ngay.',
      },
    ],
  },
  {
    slug: 'chuan-bi-file-luan-van-dong-bia-ma-vang-chuan-le',
    kind: 'guide',
    topicLabel: 'Kỹ thuật in luận văn',
    title: 'Cách căn lề Word & xuất PDF in luận văn đóng bìa mạ vàng không bị phạm gáy',
    seoDescription:
      'Hướng dẫn căn lề trái 3.5cm, chừa gáy đóng keo nhiệt, nhúng font Times New Roman và xuất PDF chuẩn trước khi đóng bìa cứng mạ vàng lấy ngay.',
    excerpt:
      'Thông số căn lề chuẩn khi in 1 mặt hoặc 2 mặt luận văn tốt nghiệp giúp trang giấy mở phẳng đẹp và chữ không bị nuốt vào gáy keo.',
    publishedAt: '2026-12-05',
    publishedDisplay: '05/12/2026',
    readTimeMinutes: 4,
    keywords: [
      'căn lề luận văn đóng bìa cứng',
      'hướng dẫn in luận văn 2 mặt không lệch',
      'đóng bìa mạ vàng lấy ngay',
    ],
    relatedService: 'gold_cover',
    relatedServiceCta: 'Liên hệ báo giá bìa mạ vàng',
    sections: [
      {
        heading: 'Thông số căn lề chuẩn để đóng bìa cứng keo nhiệt',
        body: 'Khi đóng bìa cứng mạ vàng, phần gáy sách sẽ được phay nhẹ và ép keo nhiệt khoảng 5–7 mm để giữ trang chắc chắn suốt nhiều năm. Nếu lề trái quá nhỏ (dưới 2.5 cm), nội dung sẽ bị sát mép gáy và khó đọc.',
        checklist: [
          'Lề trên (Top): 2.5 – 3.0 cm · Lề dưới (Bottom): 2.5 – 3.0 cm',
          'Lề trái (Left): 3.5 cm (chừa gáy đóng bìa cứng) · Lề phải (Right): 2.0 cm',
          'Nếu in 2 mặt, bật chế độ "Mirror margins" trong Page Setup để lề gáy đối xứng hai mặt giấy',
        ],
      },
      {
        heading: 'Nhúng font và tách riêng file bìa mạ vàng',
        body: 'Trước khi gửi file đi in, hãy lưu thành định dạng PDF từ Word để tránh nhảy dòng bảng biểu và công thức toán học. Nếu có khung viền trang bìa, hãy gửi kèm file Word trang bìa riêng để kỹ thuật viên căn chính xác khuôn ép nhũ vàng.',
      },
    ],
    howToSteps: [
      {
        name: 'Thiết lập lề gáy 3.5 cm trong Word',
        text: 'Vào Layout > Margins > Custom Margins, đặt lề trái 3.5 cm, lề phải 2.0 cm, trên và dưới 2.5–3.0 cm.',
      },
      {
        name: 'Bật Mirror Margins nếu in 2 mặt',
        text: 'Trong mục Multiple pages chọn Mirror margins để phần gáy chừa đều ở cả mặt chẵn và mặt lẻ.',
      },
      {
        name: 'Xuất file PDF chuẩn in và tách trang bìa',
        text: 'Lưu file ruột dưới dạng PDF để khóa định dạng, gửi kèm file trang bìa riêng để ép nhũ vàng sắc nét.',
      },
    ],
  },
  {
    slug: 'khac-phuc-may-in-bi-mo-soc-den-ket-giay-tai-nha',
    kind: 'guide',
    topicLabel: 'Kỹ thuật máy in',
    title: '5 dấu hiệu máy in bị mờ chữ, sọc đen, kẹt giấy & hướng dẫn xử lý nhanh tại văn phòng',
    seoDescription:
      'Nhận biết nhanh nguyên nhân máy in laser HP, Canon, Brother bị mờ giữa trang, sọc đen dọc hay kẹt giấy và cách xử lý an toàn trước khi gọi nạp mực, sửa máy in.',
    excerpt:
      'Phân biệt chính xác lỗi hết mực, hỏng trống (drum), gạt mực mòn hay cảm biến kéo giấy để tránh tốn chi phí thay linh kiện không cần thiết.',
    publishedAt: '2026-11-30',
    publishedDisplay: '30/11/2026',
    readTimeMinutes: 5,
    keywords: [
      'sửa máy in bị mờ chữ',
      'máy in bị sọc đen dọc',
      'nạp mực máy in Gò Vấp',
      'sửa chữa máy in Lê Đức Thọ',
    ],
    relatedService: 'printer_service',
    relatedServiceCta: 'Đặt lịch nạp mực & sửa máy in',
    image: SHOP_INFO.printerRepairImage,
    imageAlt: 'Kỹ thuật viên kiểm tra hộp mực và bảo dưỡng máy in laser văn phòng',
    sections: [
      {
        heading: 'Cách tự kiểm tra nhanh tại văn phòng trong 2 phút',
        body: 'Khi bản in bắt đầu xuất hiện vệt trắng dọc ở giữa trang, thường máy đã sắp hết mực. Bạn có thể tháo hộp mực (cartridge) và lắc nhẹ theo phương ngang 3–4 lần để in tạm thêm vài chục trang trước khi nạp mực mới.',
        checklist: [
          'Mờ dọc giữa trang: dấu hiệu điển hình của hộp mực sắp cạn, cần nạp mực đúng mã máy',
          'Sọc đen chạy dọc từ đầu đến cuối trang: gạt mực bám cặn hoặc trống (drum) bị xước',
          'Chấm đen lặp lại đều khoảng cách 3–7 cm: mặt trống (drum) hoặc trục sạc bị dính mực/lõm',
          'Kẹt giấy liên tục ở cửa ra: giấy bị ẩm hoặc rulo sấy / bao lụa bị rách — tuyệt đối không dùng vật nhọn cạy giấy',
        ],
      },
      {
        heading: 'Lưu ý quan trọng để kéo dài tuổi thọ hộp mực và máy in',
        body: 'Luôn bảo quản giấy in nơi khô ráo, tránh để ghim bấm sót trên giấy tái sử dụng vì chỉ một chiếc ghim nhỏ cũng có thể làm rách bao lụa sấy. Nếu máy vẫn báo lỗi sau khi khởi động lại, hãy gọi 0979 055 076 để kỹ thuật viên Ngọc Thảo Printing kiểm tra tại tiệm hoặc hỗ trợ tận nơi khu vực P. An Nhơn – Gò Vấp.',
      },
    ],
    howToSteps: [
      {
        name: 'Kiểm tra vệt mờ dọc bằng cách lắc nhẹ hộp mực',
        text: 'Tắt máy, rút hộp mực ra và lắc nhẹ ngang để xác định máy hết mực hay lỗi linh kiện.',
      },
      {
        name: 'Kiểm tra loại lỗi trên bản in thử',
        text: 'Quan sát vệt sọc đen dọc (lỗi gạt/drum) hoặc chấm lặp chu kỳ (lỗi trống từ) để báo đúng tình trạng cho kỹ thuật viên.',
      },
      {
        name: 'Gỡ giấy kẹt đúng chiều kéo giấy',
        text: 'Mở nắp máy, kéo giấy từ từ theo chiều ra tự nhiên bằng hai tay, không dùng kéo hoặc nhíp kim loại chạm vào cụm sấy.',
      },
    ],
  },
];

export const LOCAL_FAQS: LocalFaqItem[] = [
  {
    id: 'faq-gold-cover',
    question: 'Làm bìa mạ vàng lấy ngay tại Ngọc Thảo Printing mất bao lâu?',
    answer:
      'Tiệm trực tiếp ép nhũ vàng và đóng bìa cứng keo nhiệt tại 144 Lê Đức Thọ, P. AN NHƠN, TP.HCM nên chỉ mất khoảng 15 – 30 phút lấy ngay tại chỗ, không cần gửi xưởng chờ sang ngày hôm sau.',
  },
  {
    id: 'faq-wide-format',
    question: 'Tôi có thể gửi file in A0–A4 từ xa rồi ghé lấy sau được không?',
    answer:
      'Được. Bạn chỉ cần gửi file PDF, Word, AutoCAD hoặc hình ảnh qua Zalo 0979 055 076 hoặc Messenger kèm số lượng và khổ giấy (A4, A3, A2, A1, A0). Tiệm sẽ kiểm tra file, báo giá rõ ràng và in sẵn để bạn ghé lấy ngay.',
  },
  {
    id: 'faq-invoice',
    question: 'Tiệm có nhận thiết kế và in hóa đơn 1 liên, 2 liên, 3 liên số lượng ít không?',
    answer:
      'Có. Ngọc Thảo Printing nhận in hóa đơn 1 liên giấy Fort và hóa đơn nhiều liên (2 liên, 3 liên giấy Carbonless tự hằn nét), hỗ trợ lên bố cục tên cửa hàng, đóng cuốn đánh số nhảy và cấn răng cưa.',
  },
  {
    id: 'faq-printer-repair',
    question: 'Dịch vụ nạp mực và sửa chữa máy in có hỗ trợ tận nơi tại Gò Vấp không?',
    answer:
      'Có. Ngoài việc nhận máy trực tiếp tại 144 Lê Đức Thọ, P. AN NHƠN, TP.HCM, kỹ thuật viên của tiệm hỗ trợ nạp mực và sửa lỗi kẹt giấy, mờ chữ, báo lỗi chip cho các dòng HP, Canon, Brother, Epson tận nơi khu vực quận Gò Vấp và lân cận.',
  },
];

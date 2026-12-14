export type ServiceType =
  | 'photocopy'
  | 'print_bw'
  | 'print_color'
  | 'scan'
  | 'invoice'
  | 'gold_cover'
  | 'printer_service';

export type PaperSize = 'A4' | 'A3' | 'A2' | 'A1' | 'A0';
export type InvoicePly = 1 | 2 | 3;
export type PrinterJobType = 'refill_bw' | 'refill_color' | 'repair_basic';

export interface EstimateInput {
  service: ServiceType;
  paperSize: PaperSize;
  quantity: number;
  doubleSided: boolean;
  invoicePly: InvoicePly;
  goldCoverWithInnerPrint: boolean;
  printerJob: PrinterJobType;
}

export interface EstimateBreakdown {
  unitPrice: number;
  subtotal: number;
  discountRate: number;
  discountAmount: number;
  total: number;
  unitLabel: string;
  turnaroundLabel: string;
  specSummary: string;
}

export interface OrderFormInput {
  customerName: string;
  phone: string;
  note: string;
}

export interface OrderValidationResult {
  valid: boolean;
  errors: {
    customerName?: string;
    phone?: string;
  };
}

export const SERVICE_LABELS: Record<ServiceType, string> = {
  photocopy: 'Photocopy A4 – A0',
  print_bw: 'In Đen Trắng A4 – A0',
  print_color: 'In Màu A4 – A0',
  scan: 'Scan A4 – A0',
  invoice: 'In Hóa Đơn 1 & Nhiều Liên',
  gold_cover: 'Làm Bìa Mạ Vàng Lấy Ngay',
  printer_service: 'Nạp Mực & Sửa Máy In',
};

const PAPER_RATES: Record<
  'photocopy' | 'print_bw' | 'print_color' | 'scan',
  Record<PaperSize, number>
> = {
  photocopy: {
    A4: 350,
    A3: 700,
    A2: 4500,
    A1: 8500,
    A0: 16000,
  },
  print_bw: {
    A4: 450,
    A3: 900,
    A2: 6000,
    A1: 11000,
    A0: 20000,
  },
  print_color: {
    A4: 2500,
    A3: 5000,
    A2: 18000,
    A1: 32000,
    A0: 60000,
  },
  scan: {
    A4: 1500,
    A3: 3000,
    A2: 10000,
    A1: 15000,
    A0: 25000,
  },
};

const INVOICE_BOOK_RATES: Record<InvoicePly, number> = {
  1: 18000,
  2: 32000,
  3: 48000,
};

const PRINTER_SERVICE_RATES: Record<PrinterJobType, { price: number; label: string }> = {
  refill_bw: { price: 100000, label: 'Nạp mực laser trắng đen' },
  refill_color: { price: 320000, label: 'Nạp mực laser màu (mỗi hộp)' },
  repair_basic: { price: 150000, label: 'Kiểm tra & sửa chữa cơ bản' },
};

export function getVolumeDiscountRate(service: ServiceType, quantity: number): number {
  if (service === 'printer_service') {
    return quantity >= 3 ? 0.1 : 0;
  }
  if (service === 'invoice') {
    if (quantity >= 50) return 0.15;
    if (quantity >= 20) return 0.1;
    return 0;
  }
  if (service === 'gold_cover') {
    if (quantity >= 10) return 0.12;
    if (quantity >= 5) return 0.08;
    return 0;
  }
  if (quantity >= 500) return 0.15;
  if (quantity >= 100) return 0.1;
  return 0;
}

export function calculatePrintEstimate(rawInput: EstimateInput): EstimateBreakdown {
  const quantity = Math.max(1, Math.min(10000, Math.floor(rawInput.quantity || 1)));
  const { service, paperSize, doubleSided, invoicePly, goldCoverWithInnerPrint, printerJob } =
    rawInput;

  let unitPrice = 0;
  let unitLabel = 'trang';
  let turnaroundLabel = 'Lấy ngay trong 10 – 20 phút';
  let specSummary = '';

  if (service === 'photocopy' || service === 'print_bw' || service === 'print_color' || service === 'scan') {
    const baseRate = PAPER_RATES[service][paperSize];
    const supportsDoubleSided =
      (service === 'photocopy' || service === 'print_bw' || service === 'print_color') &&
      (paperSize === 'A4' || paperSize === 'A3');
    const isTwoSidedApplied = supportsDoubleSided && doubleSided;
    unitPrice = isTwoSidedApplied ? Math.round(baseRate * 0.85) : baseRate;
    unitLabel = paperSize === 'A4' || paperSize === 'A3' ? 'mặt' : 'tờ';
    turnaroundLabel =
      quantity > 300 ? 'Hoàn thành trong 1 – 2 giờ' : 'Lấy ngay trong 10 – 20 phút';
    specSummary = `${SERVICE_LABELS[service]} · Khổ ${paperSize}${
      isTwoSidedApplied ? ' · In/Photo 2 mặt' : paperSize === 'A4' || paperSize === 'A3' ? ' · 1 mặt' : ''
    }`;
  } else if (service === 'invoice') {
    unitPrice = INVOICE_BOOK_RATES[invoicePly];
    unitLabel = 'cuốn';
    turnaroundLabel = quantity >= 20 ? 'Giao sau 24 – 48 giờ' : 'Giao trong ngày / 24 giờ';
    specSummary = `In hóa đơn ${invoicePly} liên · Quyển 50–100 tờ · Đóng cuốn đánh số nhảy`;
  } else if (service === 'gold_cover') {
    unitPrice = goldCoverWithInnerPrint ? 85000 : 45000;
    unitLabel = 'cuốn';
    turnaroundLabel = 'Lấy ngay sau 15 – 30 phút';
    specSummary = goldCoverWithInnerPrint
      ? 'Bìa cứng mạ vàng lấy ngay + in ruột luận văn tiêu chuẩn (~80 trang)'
      : 'Đóng bìa cứng ép kim nhũ vàng lấy ngay (khách có sẵn ruột hoặc in tính riêng)';
  } else {
    const jobInfo = PRINTER_SERVICE_RATES[printerJob];
    unitPrice = jobInfo.price;
    unitLabel = 'máy / lần';
    turnaroundLabel = 'Hỗ trợ tại tiệm hoặc tận nơi Gò Vấp trong 30 phút';
    specSummary = jobInfo.label;
  }

  const subtotal = unitPrice * quantity;
  const discountRate = getVolumeDiscountRate(service, quantity);
  const discountAmount = Math.round(subtotal * discountRate);
  const total = subtotal - discountAmount;

  return {
    unitPrice,
    subtotal,
    discountRate,
    discountAmount,
    total,
    unitLabel,
    turnaroundLabel,
    specSummary,
  };
}

export function formatVnd(amount: number): string {
  return `${Math.round(amount).toLocaleString('vi-VN')} đ`;
}

export function validateOrderForm(input: OrderFormInput): OrderValidationResult {
  const errors: OrderValidationResult['errors'] = {};
  const trimmedName = input.customerName.trim();
  const normalizedPhone = input.phone.replace(/[\s.-]/g, '');

  if (trimmedName.length < 2) {
    errors.customerName = 'Vui lòng nhập họ tên (ít nhất 2 ký tự).';
  }

  if (!/^0\d{8,10}$/.test(normalizedPhone)) {
    errors.phone = 'Số điện thoại cần bắt đầu bằng số 0 và gồm 9–11 chữ số.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildZaloQuoteMessage(
  input: EstimateInput,
  breakdown: EstimateBreakdown,
  customerName?: string
): string {
  const greeting = customerName?.trim()
    ? `Chào Ngọc Thảo Printing, mình là ${customerName.trim()}.`
    : 'Chào Ngọc Thảo Printing, mình muốn hỏi báo giá dịch vụ:';
  return [
    greeting,
    `- Dịch vụ: ${breakdown.specSummary}`,
    `- Số lượng: ${input.quantity} ${breakdown.unitLabel}`,
    `- Ước tính tham khảo: ${formatVnd(breakdown.total)}`,
  ].join('\n');
}

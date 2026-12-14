import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildZaloQuoteMessage,
  calculatePrintEstimate,
  formatVnd,
  validateOrderForm,
  type EstimateInput,
} from './pricing';

const baseInput: EstimateInput = {
  service: 'photocopy',
  paperSize: 'A4',
  quantity: 50,
  doubleSided: false,
  invoicePly: 2,
  goldCoverWithInnerPrint: false,
  printerJob: 'refill_bw',
};

test('calculates A4 photocopy single-sided without bulk discount under 100 pages', () => {
  const result = calculatePrintEstimate({ ...baseInput, service: 'photocopy', paperSize: 'A4', quantity: 50 });
  assert.equal(result.unitPrice, 350);
  assert.equal(result.discountRate, 0);
  assert.equal(result.total, 17500);
});

test('applies 2-sided discount and 10% volume tier for >=100 A4 print sheets', () => {
  const result = calculatePrintEstimate({
    ...baseInput,
    service: 'print_bw',
    paperSize: 'A4',
    quantity: 100,
    doubleSided: true,
  });
  assert.equal(result.unitPrice, Math.round(450 * 0.85));
  assert.equal(result.discountRate, 0.1);
  assert.equal(result.total, result.subtotal - result.discountAmount);
});

test('calculates wide-format A0 color printing without 2-sided multiplier', () => {
  const result = calculatePrintEstimate({
    ...baseInput,
    service: 'print_color',
    paperSize: 'A0',
    quantity: 10,
    doubleSided: true,
  });
  assert.equal(result.unitPrice, 60000);
  assert.equal(result.total, 600000);
  assert.equal(result.unitLabel, 'tờ');
});

test('calculates scan A1 pricing accurately', () => {
  const result = calculatePrintEstimate({
    ...baseInput,
    service: 'scan',
    paperSize: 'A1',
    quantity: 4,
  });
  assert.equal(result.unitPrice, 15000);
  assert.equal(result.total, 60000);
});

test('calculates 1-ply and multi-ply invoices with volume discount at 20 books', () => {
  const singlePly = calculatePrintEstimate({
    ...baseInput,
    service: 'invoice',
    invoicePly: 1,
    quantity: 10,
  });
  assert.equal(singlePly.total, 180000);

  const twoPlyBulk = calculatePrintEstimate({
    ...baseInput,
    service: 'invoice',
    invoicePly: 2,
    quantity: 20,
  });
  assert.equal(twoPlyBulk.discountRate, 0.1);
  assert.equal(twoPlyBulk.total, 576000);
});

test('calculates gold-foil express hardcover binding with and without inner print', () => {
  const coverOnly = calculatePrintEstimate({
    ...baseInput,
    service: 'gold_cover',
    quantity: 2,
    goldCoverWithInnerPrint: false,
  });
  assert.equal(coverOnly.total, 90000);
  assert.match(coverOnly.turnaroundLabel, /15 – 30 phút/);

  const fullThesis = calculatePrintEstimate({
    ...baseInput,
    service: 'gold_cover',
    quantity: 5,
    goldCoverWithInnerPrint: true,
  });
  assert.equal(fullThesis.discountRate, 0.08);
  assert.equal(fullThesis.total, 391000);
});

test('calculates printer toner refill and repair pricing', () => {
  const refill = calculatePrintEstimate({
    ...baseInput,
    service: 'printer_service',
    printerJob: 'refill_bw',
    quantity: 3,
  });
  assert.equal(refill.discountRate, 0.1);
  assert.equal(refill.total, 270000);
});

test('validates Vietnamese customer inquiry form including hotline format 0979055076', () => {
  const invalid = validateOrderForm({ customerName: 'A', phone: '12345', note: '' });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.customerName);
  assert.ok(invalid.errors.phone);

  const valid = validateOrderForm({ customerName: 'Nguyễn An', phone: '0979055076', note: 'In A0' });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('formats VND currency and builds readable Zalo quote message', () => {
  assert.match(formatVnd(600000), /600[.,]000 đ/);
  const estimate = calculatePrintEstimate({
    ...baseInput,
    service: 'gold_cover',
    quantity: 3,
  });
  const message = buildZaloQuoteMessage(
    { ...baseInput, service: 'gold_cover', quantity: 3 },
    estimate,
    'Minh'
  );
  assert.match(message, /Ngọc Thảo Printing/);
  assert.match(message, /Minh/);
  assert.match(message, /3 cuốn/);
});

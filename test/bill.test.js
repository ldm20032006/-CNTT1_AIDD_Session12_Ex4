// Test cốt lõi Task 2: billLines(label, shares, shipFee, payer) -> string[]
// Hà viết tay, dữ liệu chép từ tiêu chí 1-4 của spec và data/days.json.
// Không đọc data/, không gọi splitBill để tính.
const test = require('node:test');
const assert = require('node:assert/strict');
const { billLines } = require('../src/bill');

// Tiêu chí 1: có người đặt hai món, sổ ghi tên "bình ", ship 25.000 đ chia 4 người, Nam ứng
test('billLines: ngày 10/12 - có người ứng đặt món, ship chia 4 (tiêu chí 1)', () => {
  const shares = [
    { name: 'Linh', amount: 42000 },
    { name: 'Nam',  amount: 47000 },
    { name: 'Bình', amount: 52000 },
    { name: 'Hà',   amount: 37000 },
  ];
  assert.deepStrictEqual(billLines('10/12/2026', shares, 25000, 'Nam'), [
    'Cơm trưa 10/12/2026 (ship 25.000 đ, Nam ứng tiền)',
    '- Linh: 42.000 đ',
    '- Nam: 47.000 đ (người ứng)',
    '- Bình: 52.000 đ',
    '- Hà: 37.000 đ',
    'Cần thu: 131.000 đ từ 3 người',
  ]);
});

// Tiêu chí 2: người ứng (Linh) không đặt món hôm đó, ship 15.000 đ chia 2 người
test('billLines: ngày 08/12 - người ứng không đặt món (tiêu chí 2)', () => {
  const shares = [
    { name: 'Nam', amount: 58000 },
    { name: 'Hà',  amount: 38000 },
  ];
  assert.deepStrictEqual(billLines('08/12/2026', shares, 15000, 'Linh'), [
    'Cơm trưa 08/12/2026 (ship 15.000 đ, Linh ứng tiền)',
    '- Nam: 58.000 đ',
    '- Hà: 38.000 đ',
    'Cần thu: 96.000 đ từ 2 người',
  ]);
});

// Tiêu chí 3: ngày miễn ship (ship = 0), Bình ứng và cũng đặt món
test('billLines: ngày 09/12 - ship 0 đ, người ứng đặt món (tiêu chí 3)', () => {
  const shares = [
    { name: 'Linh', amount: 35000 },
    { name: 'Bình', amount: 40000 },
  ];
  assert.deepStrictEqual(billLines('09/12/2026', shares, 0, 'Bình'), [
    'Cơm trưa 09/12/2026 (ship 0 đ, Bình ứng tiền)',
    '- Linh: 35.000 đ',
    '- Bình: 40.000 đ (người ứng)',
    'Cần thu: 35.000 đ từ 1 người',
  ]);
});

// Tiêu chí 4: ngày không ai đặt (shares rỗng)
test('billLines: ngày 11/12 - không ai đặt (tiêu chí 4)', () => {
  assert.deepStrictEqual(billLines('11/12/2026', [], 0, 'Nam'), [
    'Cơm trưa 11/12/2026: chưa có ai đặt.',
  ]);
});

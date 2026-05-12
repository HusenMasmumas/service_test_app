const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/phone-number', (req, res) => {
  console.log('\n--- Request Headers ---');
  console.log(JSON.stringify(req.headers, null, 2));

  let phone =
    req.headers['x-msisdn'] ||
    req.headers['x-up-calling-line-id'] ||
    req.headers['x-network-info'] ||
    req.headers['x-subscriber-number'] ||
    null;

  // mock mode: ใช้ query ?mock=0812345678 เพื่อจำลอง carrier inject
  if (!phone && req.query.mock) {
    phone = req.query.mock;
    console.log('mock phone:', phone);
  }

  console.log('phone detected:', phone);

  res.json({ phone, headers: req.headers });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running at http://192.168.1.175:${PORT}`);
  console.log(`Phone detect: http://192.168.1.175:${PORT}/phone-number`);
});

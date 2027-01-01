// Máy chủ tĩnh, không cần cài thư viện nào.
const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const crypto = require('crypto');

const PORT = process.env.PORT || 3000;
const DIR = path.join(__dirname, 'public');
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.txt': 'text/plain; charset=utf-8',
};

// Địa chỉ công khai, dùng cho ảnh xem trước khi chia sẻ link.
// Có tên miền riêng thì đặt biến SITE_URL, ví dụ https://hoc.example.vn
const SITE = (process.env.SITE_URL
  || (process.env.RAILWAY_PUBLIC_DOMAIN && `https://${process.env.RAILWAY_PUBLIC_DOMAIN}`)
  || `http://localhost:${PORT}`).replace(/\/+$/, '');

// Đọc sẵn mọi file vào bộ nhớ: nhanh, và không thể truy cập file ngoài /public.
const files = new Map();
for (const name of fs.readdirSync(DIR)) {
  const ext = path.extname(name);
  if (!TYPES[ext]) continue;
  let body = fs.readFileSync(path.join(DIR, name));
  if (ext === '.html') body = Buffer.from(body.toString('utf8').replaceAll('__SITE_URL__', SITE));
  files.set('/' + name, {
    body, type: TYPES[ext],
    gzip: ext === '.png' ? null : zlib.gzipSync(body),
    etag: '"' + crypto.createHash('sha1').update(body).digest('hex').slice(0, 16) + '"',
    cache: ext === '.html' ? 'no-cache' : 'public, max-age=86400',
  });
}

const SECURITY = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Content-Security-Policy': "default-src 'self'; script-src 'unsafe-inline'; "
    + "style-src 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; "
    + "img-src 'self' data:; connect-src 'none'; base-uri 'none'; form-action 'none'",
};

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' });
    return res.end();
  }
  const url = req.url.split('?')[0];
  if (url === '/health') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    return res.end('ok');
  }
  const f = files.get(url === '/' ? '/index.html' : url);
  if (!f) {
    res.writeHead(302, { Location: '/' }); // link gõ sai thì về trang chủ
    return res.end();
  }
  const head = { ...SECURITY, 'Content-Type': f.type, 'Cache-Control': f.cache, ETag: f.etag, Vary: 'Accept-Encoding' };
  if (req.headers['if-none-match'] === f.etag) {
    res.writeHead(304, head);
    return res.end();
  }
  const zip = f.gzip && /\bgzip\b/.test(req.headers['accept-encoding'] || '');
  if (zip) head['Content-Encoding'] = 'gzip';
  const body = zip ? f.gzip : f.body;
  head['Content-Length'] = body.length;
  res.writeHead(200, head);
  res.end(req.method === 'HEAD' ? undefined : body);
});

server.listen(PORT, '0.0.0.0', () => console.log(`Đang chạy tại ${SITE} (cổng ${PORT})`));
process.on('SIGTERM', () => server.close(() => process.exit(0)));

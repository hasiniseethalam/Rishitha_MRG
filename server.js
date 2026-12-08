import http from 'http';
import fs from 'fs';
import path from 'path';

const PORT = process.env.PORT || 8088;

const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.mp3': 'audio/mpeg',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.eot': 'application/vnd.ms-fontobject'
};

const server = http.createServer((req, res) => {
  let reqPath = decodeURI(req.url.split('?')[0]);
  if (reqPath === '/' || reqPath === '') reqPath = '/index.html';

  const filePath = path.join(process.cwd(), reqPath);

  if (!filePath.startsWith(process.cwd())) {
    res.writeHead(403);
    res.end('Access Denied');
    return;
  }

  
  // Handle RSVP submissions
  if (req.method === 'POST' && (reqPath === '/api/rsvp' || reqPath === '/wp-admin/admin-ajax.php')) {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try {
        let params = {};
        if (req.headers['content-type']?.includes('application/json')) {
          params = JSON.parse(body || '{}');
        } else {
          const parsed = new URLSearchParams(body);
          for (const [k, v] of parsed.entries()) {
            params[k] = v;
          }
        }

        const rsvpsFile = path.join(process.cwd(), 'rsvps.json');
        let rsvps = [];
        if (fs.existsSync(rsvpsFile)) {
          try { rsvps = JSON.parse(fs.readFileSync(rsvpsFile, 'utf-8')); } catch (e) {}
        }

        const submission = {
          id: Date.now(),
          timestamp: new Date().toISOString(),
          attending: params.attending || 'coming',
          guestName: params.guest_name || 'Guest',
          guestMobile: params.guest_mobile || '',
          guestCount: parseInt(params.guest_count, 10) || 1,
          selectedEvents: params.selected_events ? (typeof params.selected_events === 'string' ? JSON.parse(params.selected_events) : params.selected_events) : []
        };

        rsvps.push(submission);
        fs.writeFileSync(rsvpsFile, JSON.stringify(rsvps, null, 2), 'utf-8');
        console.log('RSVP Received from:', submission.guestName, '(' + submission.attending + ', ' + submission.guestCount + ' guests)');

        const responseData = {
          success: true,
          data: {
            status: 'success',
            id: submission.id,
            token: 'rsvp-token-' + submission.id,
            message: 'Your RSVP has been confirmed!'
          }
        };

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(responseData));
      } catch (err) {
        console.error('Error handling RSVP:', err);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, data: { message: err.message } }));
      }
    });
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    // Support video/audio streaming with Range header
    const range = req.headers.range;
    if (range && (ext === '.mp4' || ext === '.mp3')) {
      const parts = range.replace(/bytes=/, '').split('-');
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : stats.size - 1;
      const chunkSize = (end - start) + 1;
      const fileStream = fs.createReadStream(filePath, { start, end });

      res.writeHead(206, {
        'Content-Range': `bytes ${start}-${end}/${stats.size}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': chunkSize,
        'Content-Type': contentType
      });
      fileStream.pipe(res);
    } else {
      res.writeHead(200, {
        'Content-Length': stats.size,
        'Content-Type': contentType,
        'Cache-Control': 'no-cache'
      });
      fs.createReadStream(filePath).pipe(res);
    }
  });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Mangalyam Wedding Invitation Server running at: http://localhost:${PORT}/`);
});

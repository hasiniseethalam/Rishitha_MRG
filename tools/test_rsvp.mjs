import http from 'http';

const payload = new URLSearchParams({
  action: 'iw_rsvp_submit',
  attending: 'coming',
  guest_name: 'Prakash Kumar',
  guest_mobile: '+919876543210',
  guest_count: '2',
  selected_events: JSON.stringify(['Wedding', 'Reception'])
}).toString();

const req = http.request('http://127.0.0.1:8088/api/rsvp', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
    'Content-Length': Buffer.byteLength(payload)
  }
}, res => {
  let body = '';
  res.on('data', c => body += c);
  res.on('end', () => {
    console.log('RSVP Response Status:', res.statusCode);
    console.log('RSVP Response Body:', body);
  });
});

req.write(payload);
req.end();

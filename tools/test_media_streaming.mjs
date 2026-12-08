import http from 'http';

function testStream(urlPath, range) {
  return new Promise((resolve, reject) => {
    const headers = {};
    if (range) headers['Range'] = range;
    http.get(`http://127.0.0.1:8088${urlPath}`, { headers }, res => {
      console.log(`${urlPath} (Range: ${range || 'none'}) -> Status ${res.statusCode}, Content-Type: ${res.headers['content-type']}, Content-Length: ${res.headers['content-length']}, Content-Range: ${res.headers['content-range'] || 'none'}`);
      res.resume();
      res.on('end', () => resolve(res.statusCode));
    }).on('error', reject);
  });
}

await testStream('/assets/media/south-song.mp3');
await testStream('/assets/media/south-song.mp3', 'bytes=0-1024');
await testStream('/assets/media/Mangalyam-Cover-Video.mp4');
await testStream('/assets/media/Mangalyam-Cover-Video.mp4', 'bytes=0-1024');

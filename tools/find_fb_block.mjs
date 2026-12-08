import fs from 'fs';

const html = fs.readFileSync('index.html', 'utf-8');
const start = html.indexOf('<!-- WooCommerce Facebook Integration Begin -->');
const end = html.indexOf('<!-- WooCommerce Facebook Integration End -->');
if (start !== -1 && end !== -1) {
  console.log('Facebook integration block found from', start, 'to', end);
  console.log('Length:', end - start + 46);
} else {
  console.log('Not found by exact comment');
}

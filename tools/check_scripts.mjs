import fs from 'fs';
import vm from 'vm';

const html = fs.readFileSync('c:/Users/Admin/Downloads/MRG WEB/marriage project 5/marriage project 5/index.html', 'utf-8');
const scriptRegex = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
let match;
let count = 0;
let errors = 0;

while ((match = scriptRegex.exec(html)) !== null) {
  const code = match[1].trim();
  if (!code) continue;
  count++;
  try {
    new vm.Script(code);
  } catch (err) {
    errors++;
    console.error(`JS Syntax error in script #${count}:`, err.message);
    console.error('Snippet:', code.slice(0, 150));
  }
}
console.log(`Checked ${count} inline scripts. Errors: ${errors}`);

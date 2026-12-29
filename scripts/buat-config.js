const { writeFileSync } = require('node:fs');
const { join } = require('node:path');

const apiUrl = (process.env.API_URL ?? '').trim().replace(/\/+$/, '');

if (!/^https:\/\//.test(apiUrl)) {
  console.error('API_URL wajib diisi dengan alamat https backend.');
  process.exit(1);
}

writeFileSync(
  join(__dirname, '..', 'public', 'js', 'config.js'),
  `window.API_URL = ${JSON.stringify(apiUrl)};\n`,
);
console.log(`Frontend memakai backend ${apiUrl}`);

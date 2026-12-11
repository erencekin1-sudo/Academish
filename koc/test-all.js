/* koc/ altındaki tüm *.test.js dosyalarını (koc/vendor/ hariç) çalıştırır. */
'use strict';
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

function collect(dir, out) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== 'vendor') collect(p, out); }
    else if (e.name.endsWith('.test.js')) out.push(p);
  }
  return out;
}

const files = collect(__dirname, []);
let failed = 0;
for (const f of files) {
  const r = spawnSync(process.execPath, [f], { stdio: 'inherit' });
  if (r.status !== 0) { failed++; console.error('BAŞARISIZ: ' + path.relative(__dirname, f)); }
}
if (failed) { console.error(failed + ' test dosyası başarısız'); process.exit(1); }
console.log(files.length + ' test dosyası geçti');

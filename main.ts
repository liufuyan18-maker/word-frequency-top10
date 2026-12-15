// Fastest Top-10 Word Frequency Sprint in Node
// Reads the single file in /input, writes /output/<id>.out with the
// 10 most frequent words, one "<word> <count>" per line.
// Sort: count descending, then word ascending (byte order).
const fs = require('fs');
const path = require('path');

const name = fs.readdirSync('/input')[0];
const buf = fs.readFileSync(path.join('/input', name));

const counts = new Map();
let start = -1;
for (let i = 0; i <= buf.length; i++) {
  const c = i < buf.length ? buf[i] : 32;
  if (c >= 97 && c <= 122) {
    if (start < 0) start = i;
  } else if (start >= 0) {
    const w = buf.toString('latin1', start, i);
    counts.set(w, (counts.get(w) || 0) + 1);
    start = -1;
  }
}

const arr = Array.from(counts.entries());
arr.sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));

const top = arr.slice(0, 10);
const out = top.length ? top.map((e) => e[0] + ' ' + e[1]).join('\n') + '\n' : '';
const id = name.replace(/\.in$/, '');
fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync(path.join('/output', id + '.out'), out);

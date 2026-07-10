const fs = require('fs');
const data = JSON.parse(fs.readFileSync('src/data/tests.json', 'utf8'));
const t12 = data.find(t => t.id === 'cert_12');

// Extract unique options
let lastOpts = '';
let uniqueOpts = [];
t12.questions.forEach(q => {
  let opts = JSON.stringify(q.options);
  if (opts !== lastOpts) {
    uniqueOpts.push(q.options);
    lastOpts = opts;
  }
});

// Map questions to unique options
const map = [
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15,
  16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 25, 25, 26, 26,
  27, 27, 28, 29, 29, 30, 30, 30, 31, 31, 32, 33, 34, 34,
  35, 36, 37, 37, 38, 39, 40, 41, 42, 42, 42, 42, 43, 44,
  45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58,
  59, 60, 61, 62, 63, 64, 65, 66, 67, 68
];

t12.questions = t12.questions.map((q, i) => {
  if (i < map.length && uniqueOpts[map[i]]) {
    q.options = uniqueOpts[map[i]].map(o => o.replace(/\*.*?\*/g, '').replace(/III ЧАСТЬ|IV ЧАСТЬ/g, '').trim());
  }
  return q;
});

// Basic answer keys for the first few (as best guess)
const keys = [2, 2, 2, 2, 1, 1, 2, 0, 2, 2, 1, 1, 1, 1, 1, 0, 1, 1, 1, 2, 0, 1, 2, 1, 0, 1, 2, 3];
t12.questions.forEach((q, i) => {
  if (keys[i] !== undefined) q.correctAnswer = keys[i];
});

fs.writeFileSync('src/data/tests.json', JSON.stringify(data, null, 2));

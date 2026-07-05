const fs = require('fs');

const text = fs.readFileSync('raw_text.txt', 'utf8');

const lines = text.split('\n').map(l => l.trim()).filter(l => l);

const tests = [];
let currentTest = null;
let currentQuestion = null;
let mode = 'text'; // 'text' or 'keys'

let optionLetterToIndex = {
  'А': 0, 'Б': 1, 'В': 2, 'Г': 3, 'Д': 4, 'Е': 5
};

function cleanLine(line) {
  return line.replace(/\s+/g, ' ');
}

// Quick parsing logic
for (let i = 0; i < lines.length; i++) {
  let line = lines[i];
  if (line === 'ЭЛЕМЕНТАРНЫЙ УPOBEHЬ' || line === 'ЭЛЕМЕНТАРНЫЙ УРОВЕНЬ') {
    if (i < lines.length - 1 && lines[i+1].includes('тест')) {
      if (mode === 'text') {
        currentTest = {
          id: 'test_' + (tests.length + 1),
          level: 'Элементарный уровень',
          title: lines[i+1],
          questions: []
        };
        tests.push(currentTest);
        i++;
        continue;
      } else {
        currentTest = tests.find(t => t.level === 'Элементарный уровень' && t.title === lines[i+1]);
      }
    }
  } else if (line === 'ВАЗОВЫЙ УPOBEHЬ' || line === 'БАЗОВЫЙ УPOBEHЬ') {
    if (i < lines.length - 1 && lines[i+1].includes('Тест')) {
      if (mode === 'text') {
        currentTest = {
          id: 'test_' + (tests.length + 1),
          level: 'Базовый уровень',
          title: lines[i+1],
          questions: []
        };
        tests.push(currentTest);
        i++;
        continue;
      }
    }
  }

  // Check if we reached keys section
  if (line.match(/^1\.\s+[А-Яа-я];/)) {
    mode = 'keys';
    // Backtrack to find test
    let tempI = i - 1;
    while(tempI >= 0 && !lines[tempI].includes('тест') && !lines[tempI].includes('Тест')) {
      tempI--;
    }
    if (tempI >= 0) {
      let title = lines[tempI];
      currentTest = tests.find(t => t.title === title) || tests[tests.length-1];
    }
  }
}

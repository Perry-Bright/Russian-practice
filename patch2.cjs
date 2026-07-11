const fs = require('fs');
let content = fs.readFileSync('src/pages/Review.tsx', 'utf-8');
content = content.replace(
  /<div className="text-sm sm:text-base font-medium text-green-600 dark:text-green-400">\{question.options\[question.correctAnswer\]\}<\/div>/,
  `{question.correctAnswers ? (
                  <div className="text-sm sm:text-base font-medium text-green-600 dark:text-green-400">
                    {question.correctAnswers.map(idx => question.options[idx]).join(' ИЛИ ')}
                  </div>
                ) : (
                  <div className="text-sm sm:text-base font-medium text-green-600 dark:text-green-400">
                    {question.options[question.correctAnswer]}
                  </div>
                )}`
);
fs.writeFileSync('src/pages/Review.tsx', content);

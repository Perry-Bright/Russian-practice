const fs = require('fs');
let content = fs.readFileSync('src/pages/Review.tsx', 'utf-8');
content = content.replace(
  /const prompt = `You are a helpful Russian language tutor.[^`]+`;/g,
  `const correctText = question.correctAnswers 
        ? question.correctAnswers.map(idx => question.options[idx]).join(' ИЛИ ')
        : question.options[question.correctAnswer];

      const prompt = \`You are a helpful Russian language tutor. 
A student answered a multiple-choice question incorrectly.
Question: "\${question.text}"
Options: \${question.options.join(', ')}
Correct Answer: "\${correctText}"
Student's Answer: "\${answer.selectedAnswerIndex !== null ? question.options[answer.selectedAnswerIndex] : 'No answer selected'}"

Provide a concise explanation in a mix of simple Russian and English (to help an English-speaking learner of Russian) of why "\${correctText}" is correct and why "\${answer.selectedAnswerIndex !== null ? question.options[answer.selectedAnswerIndex] : 'No answer selected'}" is wrong. 
The explanation must be based ONLY on the official correct answer. Keep it under 3 sentences.\`;`
);
fs.writeFileSync('src/pages/Review.tsx', content);

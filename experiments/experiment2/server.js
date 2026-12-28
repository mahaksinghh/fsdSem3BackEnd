const fs = require('fs');
fs.writeFileSync('student.txt', 'Mahak, B.Tech');
console.log('Created:', fs.readFileSync('student.txt', 'utf8'));
fs.appendFileSync('student.txt', '\nSemester 3');
fs.renameSync('student.txt', 'student-data.txt');
console.log('Updated file');
fs.unlinkSync('student-data.txt');
console.log('Deleted file');

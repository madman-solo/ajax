const fs = require('fs')
console.log(__dirname);
const path = require('path')
const filepath = path.join(__dirname, '..', 'text2.txt')
fs.readFile(filepath, (err, data) => {
  if (err) throw err;
  else console.log(data.toString());
})

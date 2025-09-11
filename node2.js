// 1.引入fs模块：
const fs = require('fs')
// 2.调用writebale写入内容：
// 建议写入字符串内容，会覆盖目标文件所有内容
fs.writeFile('./text2.txt', '欢迎使用fs模块读写文件内容', err => {
  if (err) throw err;
  else console.log('文件写入成功');
})
// 3.调用readFile读取内容：
fs.readFile('./text2.txt', (err, data) => {
  // data是文件内容的Buffer对象（Buffer数据流）
  if (err) throw err;
  // data是一个二进制数据，需要转换成字符串
  else console.log(data.toString());//把Buffer数据转换成字符串
})
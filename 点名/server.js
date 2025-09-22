
const express = require('express');
const cors = require('cors');
const lodash = require('lodash');
const { stuName } = require('./stuName.js');

const server = express()
server.use(cors())

server.get('/api/rand', (req, res) => {
  const num = Math.round(lodash.random(0, 10, true));
  const randomName = stuName[num];
  console.log(randomName);
  console.log(num);
  console.log(stuName);


  res.send(randomName)
})
server.listen(3400, () => {
  console.log('web服务启动了');

})



// 需求1：编写web服务，支持跨域，前端get请求，请求/api/rand接口
// 1.创建web服务对象：
// const http = require('http');
// const server = http.createServer();
// const path = require('path');
// const name = require(path.join(__dirname, 'stuName.js'));
// const _ = require('lodash');



// 2.监听request事件，处理请求和响应
// server.on('request', (req, res) => {
//   // 设置响应头，允许跨域
//   res.setHeader('Access-Control-Allow-Origin', '*');
//   // 设置响应内容格式为json
//   res.setHeader('Content-Type', 'application/json;charset=utf-8');

//   if (req.url === '/api/rand' && req.method === 'GET') {

//     // 在请求处理时才生成随机数，确保每次请求都能得到不同结果
//     const num = _.random(0, name.length - 1, true);
//     const randomName = name[num];
//     console.log(randomName);

//     res.end(JSON.stringify({
//       // 返回JSON数据给前端
//       data: randomName || '游客'
//       // 输出不了名字
//     }))
//   } else {
//     res.end(JSON.stringify({
//       status: 404,
//       message: '请求的地址不存在'
//     }))
//   }
// })
// // 3.启动web服务监听对应端口号：
// server.listen(3000, () => {
//   console.log('server running at http://localhost:3000/api/rand');

// })
// // 需求2：使用npm下载Lodash包，随机产生一个0-10之间的任意整数。
// // 需求3：自定义模块stuName.js导出一个数组，值为10个名字，并随机取出一个名字返回给千前端。

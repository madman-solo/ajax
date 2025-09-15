// 目标：基于express本地软件包，开发web服务，返回资源给请求方
// 1.导入express软件包并创建web服务：
const express = require('express')
const server = express()
// 2.监听请求的方法和请求的资源路径
//注意：回调函数中有两个形参，分别表示请求和响应对象
server.get('/', (req, res) => {
  res.send('hello express')
})
// 3.监听任意的请求方法和请求的资源路径：
server.all(/^\/.*/, (req, res) => {
  res.status(404)
  res.send('您要找的资源不存在')
})
// 4.启动web服务
server.listen(3333, () => {
  console.log('express web服务启动成功，端口号是3333');
})
// 当路由路径是不带引号的正则表达式（如 /^\/.*/）时，Express 会直接按正则规则匹配路径，
// 不经过 path-to-regexp 的参数解析逻辑，从而避开兼容性问题。
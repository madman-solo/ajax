const express = require('express')
const server = express()
const cors = require('cors')
server.use(cors())
const port = 3000
// 重要：配置JSON解析中间件，否则req.body会是undefined
server.use(express.json());
// 解析URL编码的请求体（可选，根据前端发送方式）
server.use(express.urlencoded({ extended: true }));

let students = []

server.get('/result', (req, res) => {
  console.log(1);
  res.send(students)
})


server.get('/result/:id', (req, res) => {
  const id = Number(req.params.id);
  console.log(req.params.id);

  if (id) {
    const targetObject = students.find(e => e.id === id);
    if (targetObject) {
      res.send(targetObject);
    } else {
      res.status(404).send({ error: '未找到该学生' });
    }
  } else {
    res.status(400).send({ error: '请提供学生ID' });
  }
});
server.post('/result', (req, res) => {
  const { stuname, age, sub, academic, gender } = req.body
  const id = students.length + 1
  // 验证必要字段：
  if (!stuname || !age || !sub || !academic || !gender) {
    return res.status(400).send({ error: '请先提供完整的学生信息' })
  }
  // 创建新的学生对象：
  const newStudent = {
    id,
    stuname,
    age,
    sub,
    academic,
    gender
  };
  students.push(newStudent);
  res.status(201).send(newStudent); // 返回新增的学生信
})
server.put('/result/:id', (req, res) => {
  const id = Number(req.params.id);
  const { stuname, age, sub, academic, gender } = req.body

  // 请求时应该从该条数据中拿到它对应的id,所以开始时要绑定他的id
  // 验证必要字段：
  if (!stuname || !age || !sub || !academic || !gender) {
    return res.status(400).send({ error: '请先提供完整的学生信息' })
  }
  // 修改需要编辑的学生对象：
  const editStudent = {
    id,
    stuname,
    age,
    sub,
    academic,
    gender
  };
  // 替换要修改的学生信息：
  students[id - 1] = editStudent
  res.status(201).send(editStudent); // 返回编辑后的学生信息
})
server.delete('/result/:id', (req, res) => {
  const id = Number(req.params.id) //获取请求参数中的id
  if (id) {
    students.splice(id - 1, 1)
    console.log(students);

    res.send(students)
  }
})
server.listen(port, () => {
  console.log(`服务器运行在 http://localhost:${port}`);
})
import { apikey } from '../callapi.js'
const express = require('express')
const cors = require('cors')
// 2. 引入依赖
// const dotenv = require('dotenv');
const axios = require('axios')
const path = require('path');
//实例化：
const app = express()
const port = 3400
// 中间件：
app.use(cors())
app.use(express.json())

let accessToken = '';
let tokenExpiresAt = 0;

// 获取百度API的access token
const getToken = async () => {
  if (Date.now() < tokenExpiresAt - 300000) {//提前5分钟刷新
    return accessToken
  }
  try {
    const res = await axios.get('https://aip.baidubce.com/oauth/2.0/token', {
      params: {
        grant_type: 'client_credentials',
        client_id: apikey,       // 使用环境变量中的AK
      }
    })
    accessToken = res.data.access_token;
    tokenExpiresAt = Date.now() + res.data.expires_in * 1000;
    return accessToken;

  } catch (err) {
    console.log('更新令牌失败', err);
  }
}
// 存储聊天历史：
let chatHistory = [
  {
    role: "system",
    content: "你是一个友好的知识问答助手，用简洁明了的语言回答用户问题。"
  }
];


// 接口，响应前端发来的请求，返回数据：
app.post('/api/chat', async (req, res) => {
  try {
    const reqMes = req.body.message
    if (!reqMes) {
      return res.status(400).json({ error: '请输入消息内容' })
    }
    // 存储内容到聊天历史中：
    chatHistory.push({ role: 'user', content: reqMes })
    // 获取聊天令牌：
    const token = await getToken()
    // 调用百度文心一言API:
    const aires = await axios.post(
      `https://aip.baidubce.com/rpc/2.0/ai_custom/v1/wenxinworkshop/chat/ernie-bot?access_token=${token}`,
      {
        messages: chatHistory,
        temperature: 0.7,
        max_tokens: 1000
      },
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    )
    // 获取AI回答：
    const response = aires.data.result
    // 将回答记录进聊天历史中：
    chatHistory.push({ role: 'assistant', content: response })
    // 限制历史记录长度
    if (chatHistory.length > 20) {
      chatHistory = [chatHistory[0], ...chatHistory.slice(-18)];
    }
    // 返回回答：
    res.send(response)
  }
  catch (err) {
    console.log('获取资源失败', err);
  }
})
// 启动服务器：
app.listen(port, () => {
  console.log('服务器运行成功');
})


## 黑马就业数据平台-项目：
![alt text](image-78.png)
![alt text](image-79.png)
![alt text](image-140.png)
1.git文件夹
2.文件夹里面打开git-bash
3.初始化仓库：输入：git init
4.文件夹里面导入模板素材
5.输入：git add.
6.输入：git commit -m"初始化"
7.git log --oneline
8.创建并转到新的分支dev,输入：git checkout -b dev
9.项目目录:
![alt text](image-80.png)
10.axios基地址：
![alt text](image-81.png)
![alt text](image-82.png)
11.抽取轻提示函数：
![alt text](image-83.png)
![alt text](image-84.png)
![alt text](image-85.png)
12.用户注册及校验：
![alt text](image-86.png)
![alt text](image-87.png)
![alt text](image-88.png)
13.用户登录：
![alt text](image-89.png)
![alt text](image-90.png)
![alt text](image-91.png)
14.JWT介绍：
![alt text](image-92.png)
![alt text](image-93.png)
作用：使用令牌（token）访问页面，调用接口。
15.
![alt text](image-94.png)
token在‘应用’里面看。
![alt text](image-95.png)
16.
![alt text](image-96.png)
![alt text](image-97.png)
17.退出登录：
![alt text](image-98.png)
![alt text](image-99.png)
查看需要删除的键：
![alt text](image-100.png)
![alt text](image-102.png)
git：
![alt text](image-101.png)
18.首页——统计数据：
![alt text](image-103.png)
![alt text](image-104.png)
![alt text](image-105.png)
19.首页——登陆状态失效：
![alt text](image-106.png)
![alt text](image-107.png)
### axios拦截器：
![alt text](image-119.png)
#### axios拦截器-请求拦截器统一设置-设置token：
![alt text](image-108.png)
![alt text](image-77.png)
![alt text](image-110.png)
##### `axios.interceptors.request.use()` ：
该方法需要传入两个函数参数：一个用于处理成功的请求，一个用于处理请求错误。

使用方式如下：

```js
axios.interceptors.request.use(
  // 请求成功时的处理函数
  (config) => {
    // 可以在这里修改请求配置，如添加token、设置请求头等
    // 例如：config.headers.Authorization = 'Bearer ' + token;
    return config; // 必须返回配置对象
  },
  // 请求错误时的处理函数
  (error) => {
    // 处理请求错误，如网络错误等
    return Promise.reject(error); // 返回错误供后续处理
  }
);
```

这个拦截器会在每个请求发送前执行，你可以利用它统一处理请求配置，比如添加认证信息、设置默认参数等，从而避免在每个请求中重复编写相同的代码。
#### axios-拦截器（响应部分）-统一处理token失效：
![alt text](image-111.png)
![alt text](image-112.png)
>响应拦截器可以先一步拿到报错结果（相较于登陆页面的报错信息）

省去登陆页面失效的处理内容：
![alt text](image-113.png)
统一处理首页-统计数据内容：
![alt text](image-114.png)
common.js部分：
![alt text](image-115.png)
![alt text](image-116.png)
#### aixos响应拦截器——数据剥离：
![alt text](image-117.png)
![alt text](image-118.png)
### 图表显示模块：
#### 数据看板-薪资走势：
![alt text](image-138.png)
![alt text](image-137.png)
![alt text](image-139.png)
##### 绘制图表三步骤：
- 初始化ECharts实例
- 定义选项和数据
- 基于选项和数据绘制图表
![alt text](image-141.png)
![alt text](image-142.png)
###### 调整薪资走向折线图的粗细和标记点大小：
![alt text](image-143.png)
###### 调整线段颜色和区域颜色（渐变）:
![alt text](image-144.png)
![alt text](image-145.png)
![alt text](image-146.png)
###### 薪资走势-tooltip:
![alt text](image-147.png)
#### 数据看板-薪资分布：
![alt text](image-152.png)
##### 渲染函数：
![alt text](image-148.png)
![alt text](image-149.png)
![alt text](image-150.png)
![alt text](image-151.png)
#### 数据看板-每组薪资：
![alt text](image-153.png)
![alt text](image-154.png)
###### 调整数据：
![alt text](image-155.png)
![alt text](image-156.png)
###### 切换效果：
![alt text](image-157.png)
![alt text](image-158.png)
#### 数据看板-薪资籍贯分布：
![alt text](image-159.png)
#### 数据看板-代码上传:
![alt text](image-160.png)
在已经确定好分支的情况下，可以直接：
- 拉：`git pull`
- 推送：`git push`
### 学生信息管理-公共逻辑整合：
![alt text](image-161.png)
>用户名标签还有退出登录的标签Id名都一样，所以和首页的部分相同：
![alt text](image-162.png)
![alt text](image-163.png)
#### 信息管理-新增学员：
![alt text](image-165.png)
##### 显示弹框：
![alt text](image-164.png) 
##### 省市区联动：
![alt text](image-166.png)
![alt text](image-167.png)
##### 数据新增：
![alt text](image-168.png) 
![alt text](image-169.png)
![alt text](image-170.png)
#### 信息管理-删除数据：
![alt text](image-171.png)
##### 抽取函数-删除数据：
![alt text](image-172.png)
#### 信息管理-编辑学生信息：
![alt text](image-174.png)
###### 信息管理-抽取编辑函数：
![alt text](image-173.png)
###### 信息管理-根据id获取数据：
![alt text](image-176.png)
###### 信息管理-弹框+设置部分数据：
![alt text](image-175.png)
###### 信息管理-设置籍贯：
![alt text](image-177.png)
###### 小技巧：
![alt text](image-178.png)
>在控制台可以直接打印出$0，显示的是相应的元素数据。
##### 信息管理-保存修改：
![alt text](image-179.png) 
###### 给弹框dom元素设置自定义Id属性：
![alt text](image-180.png)
>有id值的是编辑框，没有的是新增框。
###### 函数抽取+调用：
![alt text](image-181.png)
![alt text](image-182.png)
###### 数据收集+转换+提交（和数据新增的函数相似）：
![alt text](image-183.png)
##### 信息管理-调整弹框逻辑：
![alt text](image-184.png)
![alt text](image-185.png)
>`form.reset()`表单的清空并不会清空选项框。
## git仓库配置：
![alt text](image-120.png)
![alt text](image-121.png)
![alt text](image-122.png)
![alt text](image-123.png)
![alt text](image-124.png)
![alt text](image-125.png)
![alt text](image-126.png)
## 数据可视化：
![alt text](image-127.png)
![alt text](image-128.png)
![alt text](image-129.png)
### echarts基础配置：
![alt text](image-130.png)
![alt text](image-131.png)
练习配置tittle和legend：
![alt text](image-132.png)
练习配置grid和xAxis:
![alt text](image-133.png)
练习yAxis和tooltip:
![alt text](image-134.png)
![alt text](image-135.png)
练习series和color:
![alt text](image-136.png)
## Node.js:
![alt text](image-186.png)
安装：
![alt text](image-187.png)
使用：
![alt text](image-188.png)
fs模块：
![alt text](image-189.png)
集成终端中：cls代表清空当前终端屏幕上的内容。
示例：
![alt text](image-190.png)
path模块：
![alt text](image-191.png)
示例：
![alt text](image-194.png)
![alt text](image-192.png)
>cd 03：即进入当前文件的子目录中的03文件中。
简化版：
![alt text](image-193.png)
###### 注意：
- 当第一次输入有错误时，终端会报错，即使第二遍改对了，也不会再执行了
- 需要把上面的代码注释掉，再执行第二遍
### 案例——压缩前端HTML代码：
![alt text](image-195.png)
### 案例——压缩前端Js代码并整合进html中：
![alt text](image-196.png)
![alt text](image-197.png)
### URL：
![alt text](image-200.png)
![alt text](image-199.png)
![alt text](image-198.png)
### Web服务：
##### 创建Web服务：
![alt text](image-201.png)
![alt text](image-202.png)
Ctrl+C：终止程序
cls：清空屏幕
##### 支持中文字符：
![alt text](image-203.png)
### 省份列表案例：
![alt text](image-204.png)
![alt text](image-206.png)
![alt text](image-205.png)
>`res.end()`即结束响应。注意：该方法返回的字符串只能是JSON格式。
### 城市列表案例：
![alt text](image-207.png)
![alt text](image-209.png)
![alt text](image-210.png)
### 案例-浏览时钟：
![alt text](image-211.png)
### 模块化：
![alt text](image-212.png)
##### CommonJs标准语法:
![alt text](image-213.png)
##### ECMAScript标准语法：
![alt text](image-214.png)
![alt text](image-215.png)
### 包:
![alt text](image-216.png)
###### 示例：
![alt text](image-217.png)
![alt text](image-218.png)
###### 重点：
![alt text](image-219.png)
#### npm-软件包管理器：
![alt text](image-220.png)
##### 重点：
npm要求
###### 使用步骤：
![alt text](image-221.png)
###### 示例：
![alt text](image-222.png)
###### 总结：
![alt text](image-223.png)
![alt text](image-224.png)
### nodemon:
![alt text](image-225.png)
![alt text](image-226.png)
###### 使用 nodemon 等自动重启工具
性别归类案例中：
如果你用 nodemon your-script.js 执行脚本，nodemon 会监控文件变化并自动重启脚本。如果你的脚本运行过程中会修改自身或监控目录下的文件（比如你代码中会生成 “男.json”“女.json” 并保存在监控目录下），就会触发 nodemon 再次重启脚本，形成循环调用。
例如：
脚本运行 → 生成 “男.json” → nodemon 检测到文件变化 → 重启脚本 → 再次生成文件 → 再次重启……
###### nodemon核心功能：
nodemon 的核心功能是监控指定目录下的文件变化（默认是执行脚本所在的目录），当检测到文件被修改（新增、编辑、删除）时，会自动重启脚本。
>注意：
dist 目录通常是打包输出目录，不会包含在 nodemon 默认的核心监控范围内（nodemon 更关注源代码文件）。
### node.js总结：
![alt text](image-227.png)
![alt text](image-228.png)
![alt text](image-229.png)
注意：浏览器地址栏里默认发起的是get请求。
### express：
![alt text](image-230.png)
## 浏览器的同源策略：
![alt text](image-231.png)
>http默认访问的端口是:80
![alt text](image-232.png)
![alt text](image-233.png)
## 跨域问题：
![alt text](image-234.png)
![alt text](image-235.png)
#### 解决方案（后端）-CORS：
![alt text](image-236.png)
###### 后端解决：
![alt text](image-237.png)
![alt text](image-238.png)
![alt text](image-239.png)
#### 解决方案（后端）-同源访问：
![alt text](image-240.png)
![alt text](image-241.png)
![alt text](image-242.png)
![alt text](image-243.png)
![alt text](image-244.png)
#### 总结：
![alt text](image-245.png)
## Webpack:
### 初介绍：
![alt text](image-252.png)
![alt text](image-246.png)
![alt text](image-250.png)
### 打包：
##### 下包：
![alt text](image-247.png)
- webpack:核心包
- webpack-cli:此工具用于在命令行中运行 webpack。
>注意：
安装一个将被打包到生产环境 bundle 的包时，应该使用 npm install --save；而安装一个用于开发环境的包时（例如代码检查工具、测试库等），应该使用 npm install --save-dev。请查看 npm 文档 以了解更多相关信息。
##### 自定义配置：
![alt text](image-248.png)
##### 运行自定义命令：
![alt text](image-249.png)
#### 总结：
![alt text](image-251.png)
### 配置：
![alt text](image-253.png)
###### 一：
![alt text](image-254.png)
###### 二：
![alt text](image-255.png)
##### 总结：
![alt text](image-256.png)
### 案例：
![alt text](image-257.png)
![alt text](image-258.png)
### 自动生成html文件：
#### 插件
>插件用于扩展Webpack的功能，如优化打包、生成 HTML、压缩代码等。

![alt text](image-259.png)
![alt text](image-260.png)
![alt text](image-261.png)
![alt text](image-262.png)
### Webpack加载器（loader）：
>Webpack 本身只能处理 JS 和 JSON 文件，Loader 用于转换非 JS 资源（如 CSS、图片、TypeScript 等）为模块。
#### 打包css模块：
![alt text](image-263.png)
##### 处理 CSS 文件
>需要 `css-loader`（解析 CSS 中的 @import 和 url()）和 `style-loader`（将 CSS 注入到 HTML的`<style>` 标签中）。
###### 安装依赖：
`npm install css-loader style-loader --save-dev`
###### 配置：
```js
// webpack.config.js
module.exports = {
  module: {
    rules: [
      {
        test: /\.css$/, // 匹配所有 .css 文件
        exclude: /node_modules/, // 排除 node_modules 目录
        use: ['style-loader', 'css-loader'] // 执行顺序：css-loader -> style-loader
      }
    ]
  }
};
```
![alt text](image-264.png)
![alt text](image-265.png)
#### 打包less模块：
![alt text](image-266.png)
#### 资源模块：
![alt text](image-267.png)
###### `type:'asset'`根据文件的大小：
- 大于8Kb，文件复制到输出的目录下
- 小于8kb,把文件转成base64打包进js文件中（减少网路请求次数）
![alt text](image-268.png)
![alt text](image-269.png)
![alt text](image-270.png)
#### babel-loader:
![alt text](image-271.png)
`-D`就相当于：`--save-dev`
##### babel编译器：
![alt text](image-272.png)
![alt text](image-273.png)
### 注册用户：
![alt text](image-274.png)
###### 引入axios包：
![alt text](image-283.png)
### Webpack开发服务器：
![alt text](image-275.png)
##### 步骤一：
![alt text](image-276.png)
##### 步骤二：
![alt text](image-277.png)
##### 步骤三：
![alt text](image-278.png)
>取消进程:`ctrl+C`
### 打包模式：
![alt text](image-279.png)
### 开发环境调错-source map：
![alt text](image-280.png)
![alt text](image-281.png)
### 解析别名alias:
![alt text](image-282.png)
## 使用lodash包里面的随机数函数：
```js
// 导入lodash
const _ = require('lodash');

// 使用lodash的random函数生成0-10之间的随机整数
// 当第三个参数为true时，生成整数
const randomInt = _.random(0, 10, true);

// 输出结果
console.log('生成的0-10之间的随机整数是：', randomInt);
```
>_.random(min, max, isInteger)是 lodash 提供的随机数生成函数
第一个参数0是最小值
第二个参数10是最大值
第三个参数true指定生成整数（如果不传递此参数，默认生成浮点数）
## res.end()&&res.send():
#### res.end()
>是 Node.js 原生 HTTP 模块提供的基础方法，仅用于结束响应流程。
它的主要作用是告知客户端 "响应已完成"，可以不带参数（仅结束响应），也可以传递简单的字符串或 Buffer 作为响应体，但不会自动处理数据格式或设置响应头。

示例：
```js
// 原生 HTTP 模块中使用
const http = require('http');
http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/plain'}); // 需要手动设置响应头
  res.end('Hello World'); // 结束响应并发送内容
}).listen(3000);
```

#### res.send()
>是 Express 框架提供的便捷方法（原生 HTTP 模块没有），不仅能结束响应，还会自动处理数据格式和响应头。
它支持多种数据类型（字符串、对象、数组、Buffer 等），并会根据数据类型自动设置 Content-Type（如 JSON 数据会自动设置为 application/json）。

示例：
```js
// Express 框架中使用
const express = require('express');
const app = express();
app.get('/', (req, res) => {
  res.send({ message: 'Hello World' }); // 自动设置 Content-Type: application/json
});
app.listen(3000);
```
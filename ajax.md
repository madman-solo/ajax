## Ajax解释：
>Ajax是一种在不重新加载整个页面的情况下与服务器交换数据的技术。
它允许网页在后台与服务器进行通信，从而实现动态更新内容。

## url:
url是资源在网络上的地址
实际工作中，url是由后端工程师提供的，前端工程师只需要使用即可。
### url常见组成部分：
- 1.协议：如http、https
- 2.域名：如www.example.com
- （ 3.端口号：如: 80（可选））
- 4.资源路径：如 / path / to / resource，资源在服务器的位置，资源和路径的对应关系由服务器决定
- （5.查询参数：如 ? key = value & key2=value2（可选））
- （6.片段标识符：如#section1（可选））
例如：
```js
http://hmajax.itheima.net/api/province
http：协议
hmajax.itheima.net：域名
/ api / province：资源路径
```
## 查询参数：
#### 查询参数：URL查询参数是提供给网络服务器的额外参数。
##### 查询参数格式：
    语法：？键 = 值 & 键2=值2
例如：
`https://www.baidu.com/s?wd=ajax&ie=utf-8`
有：
>浏览器--查询参数-->百度的服务器
>服务器--响应数据（查询结果）--> 浏览器
## axios的基本使用步骤为：
  - 导包：引入插件或者引入axios库文件(可通过CDN或者包管理工具)

通过CDN引入：
```js
<script src="https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"></script>
```
  - 调用其请求方法（支持Promise）：
     - 发请求：创建ajax对象，获取数据地址
     - 通过.then接受并使用数据
#### 在实际操作中，一般使用axios传递查询参数：
>通过params属性传递查询参数.
例如：
```js
axios({
  url: 'http://hmajax.itheima.net/api/province',
  params: {
    key: value,
    key2: value2
  }
}).then(res => {
  // 接受并使用数据
  console.log(res.data);
})
```
巩固内容：对象属性赋值的简写：属性名和变量名相同时可以直接写属性名
## 获取城市请求并渲染案例

## axios请求配置：
>url: 请求的URL地址
method: 请求方法（GET、POST等）（post提交数据，get查询数据）
params: 查询参数（GET请求时使用）
>data: 提交数据（POST请求时使用）

例如：
```js
axios({
  url: '',
  method: 'post',(get可以不写)(不区分大小写)
data: {
  key: 'value'
},
})
```
>axios的catch方法用于捕获请求错误。
例如：
```js
axios({
  url: 'http://hmajax.itheima.net/api/province',
  params: {
    key: 'value'
  }
}).then(res => {
  console.log(res.data);
}).catch(err => {
  console.error('请求错误:', err);
});
```
处理跨域问题:
>在实际开发中，前端和后端可能部署在不同的域名或端口上，这会导致跨域问题。
可以通过CORS（跨源资源共享）来解决跨域问题。
>服务器需要设置响应头来允许跨域请求。
## 请求报文：
>请求报文：浏览器发送给服务器的内容。
### 请求报文的组成部分：
-  请求行：包含请求方法、URL和HTTP版本（协议）。
- 请求头：以键值对的格式携带的附加信息，包含请求的元数据，如用户代理、内容类型等
- 空行
- 请求体：包含要发送给服务器的数据（通常在POST请求中使用）。

例如：
```js
GET / api / province HTTP / 1.1（请求行）
Content - Type: application / json（请求头）(发送内容的格式)

{ "key": "value" }（请求体）
```
>通过Chrome的网络面板可以查看请求报文的详细信息。（点击请求 -> 标头 -> 请求标头(查看源代码（里面是请求行和请求头）)，载荷里面是请求体）（payload）

## 响应报文：
>响应报文：服务器返回给浏览器的内容。
规定了浏览器发送及服务器返回内容的格式。
### 响应报文的组成部分：
- 1. 响应行：包含HTTP版本（协议）、状态码（HTTP响应状态码），状态消息。
- 2. 响应头：以键值对的格式携带的附加信息，包含响应的元数据，如内容类型、服务器信息等。
- 3. 空行
- 4. 响应体：包含实际的响应数据（如HTML、JSON等）（返回的资源）。

例如：
```js
HTTP / 1.1 200 OK（响应行）
Content - Type: application / json（响应头）

{ "key": "value" }（响应体）
```
### HTTP响应状态码:
>HTTP响应状态码：HTTP响应状态码用来表明请求是否成功。
#### 常见的状态码：
>1. 200 OK：请求成功，服务器返回了请求的资源。
>2. 403 Forbidden：服务器拒绝请求，可能是权限问题。
>3. 404 Not Found：请求的资源不存在。
>4. 500 Internal Server Error：服务器内部错误，无法处理请求。

| 状态码 | 说明               |
| ------ | ------------------ |
| 1xx    | 信息性状态码       |
| 2xx    | 成功状态码         |
| 3xx    | 重定向状态码       |
| 4xx    | 客户端错误状态码   |
| 5xx    | 服务器错误状态码   |
## 接口文档
>跟接口相关的信息，直接找接口文档
#### 接口文档：描述接口的文章（后端工程师）
##### 接口：使用AJAX和服务器通讯时，使用的URL，请求方法，以及参数
![alt text](image.png)
>里面的Body参数放进data中。
//用户登录案例
## form-serialize:快速收集表单的值
#### 用法：
```js
const form=document.querySelector('.example-form')
const data=serialize(form,{hash:true,empty:true})
```
注意：
>表单元素需要设置成name属性，会成为对象的属性名.
name属性设置的值和接口文档一致

hash设置生成的数据格式：
  - true：js对象（常用）
  - false：查询字符串

empty是否收集空数据：
  - true：收集空数据，保证格式和表单一致（推荐用法）
  - false：不收集空数据，格式和表单不一定一致（不推荐）

![alt text](image-1.png)
## bootstrap弹框：
#### 1.通过属性控制：
```js
<button data-bs-toggle="modal" data-ba-target="css选择器">弹框</button>
<button data-bs-dismiss="modal">隐藏弹框</button>
```
`data-bs-toggle="modal"`是弹框模式
`data-ba-target="css选择器"`是要弹出的目标选择器
例如：
![alt text](image-2.png)
#### 2.通过js控制：
```js
// 创建弹框：
const modal=new bootstrap.Modal(document.querySelector('弹框选择器'))
// 显示弹框：
modal.show()
// 隐藏弹框：
modal.hide()
```
相较于属性控制的优点：
>在隐藏弹框之前可以添加额外的操作（比如说把内容发送到服务器）

## 综合管理-图书案例
整体步骤：
![alt text](image-15.png)
index.html中：
![alt text](image-3.png)
![alt text](image-4.png)
index.js中：
![alt text](image-7.png)
![alt text](image-5.png)
![alt text](image-6.png)
### 自定义属性名：
`data-id=""`
判断类名是否存在：`if(e.target.classList.contains(''))`
父元素：`e.target.parentNode`
获取自定义属性：`e.target.parentNode.dataset`
用隐藏的表单元素藏id:`<input type="hidden>"`
### 删除弹框：
![alt text](image-8.png)
![alt text](image-9.png)
### 编辑弹框：
#### 1.获取数据：
![alt text](image-11.png)
#### 2.编辑弹框：
![alt text](image-10.png)
>编辑的时候使用新的弹框，根据拿到的数据，将数据放进新的弹框里
![alt text](image-12.png)
#### 3.保存修改：
修改数据:`message:'PUT'`
![alt text](image-13.png)
![alt text](image-14.png)
## 图片上传：
`<input type="file">`用这个可以选文件（包含图片格式）。
### 图片上传三步骤：
![alt text](image-16.png)这种形式是伪数组。

如果接口文档中：![alt text](image-20.png)
就要用到FormData对象

![alt text](image-17.png)FormData中是表单数据。

![alt text](image-18.png)在控制台找到目的内容，直接复制目的内容属性名，就能一步到位复制到目的内容的路径。

调用上传接口，并找出渲染在浏览器页面的图片路径之后：
![alt text](image-19.png)
#### 图片上传三步骤之总结：
![alt text](image-23.png)
![alt text](image-21.png)
接口文档：![alt text](image-22.png)
## 网页换肤：
#### index.html:![alt text](image-30.png)
#### index.js:
![alt text](image-27.png)

##### lable使用小技巧：![alt text](image-25.png)
>：为了使点击lable就等同于点击input：

>需要让 `<label>` 和 `<input>` 关联，并且隐藏原始的文件选择按钮，只用 label 来触发。
这样设置：

- 给 `<label> `的 for 属性和` <input>` 的 id 保持一致。
- 给 `<input>` 添加 style="display:none;" 隐藏它。
- 点击 `<label>` 就会弹出文件选择框。

##### 设置网页背景图模板格式：
![alt text](image-24.png)
>&&优先级高于=,通过（）提升优先级:
![alt text](image-28.png)
##### 网站换肤完整步骤；![alt text](image-26.png)
##### 本地持久化图片URL：![alt text](image-29.png)
## 综合案例-个人设置:
#### 信息渲染：
获取->渲染
![alt text](image-31.png)
![alt text](image-33.png)
>遇到接收参数里看不懂的键名，直接查询接口文档

![alt text](image-34.png)
>动态改变的参数用[],而不用点语法。
#### 修改头像：
调用接口->更新头像URL
![alt text](image-32.png)
#### 修改信息：
收集数据->调用接口->提示用户
![alt text](image-35.png)
##### 定时隐藏的弹框小插件使用：
```js
<div class="toast" data-bs0delay="1500">
// 内容略
</div>
//创建弹框：
const toastDom=document.querSelector("提示框选择器")
const toast=new bootstrap.Toast(toastDom)
// 显示弹框：
toast.show()
```
#### 小tips：
`<img src="../image-1.png" alt="Avatar" class="avatar">`:
- alt="Avatar" 是图片加载失败时显示的替代文本（通常用于无障碍和 SEO）。
- class="avatar" 给图片加上 avatar 这个 CSS 类，可以用来设置样式。
>上传文件必须用 FormData，不能用普通对象。
## put和post:
>- PUT 是 "更新"，幂等，目标 URI 是资源本身。
>- POST 是 "创建"，非幂等，目标 URI 是资源的父级容器。

- PUT：表示 "更新" 资源，具有幂等性（多次执行相同操作，结果相同）。
它的核心思想是 "将请求中的资源替换为目标 URI 所标识的资源"。
例如：PUT /users/123 表示 "用请求体中的数据更新 ID 为 123 的用户"。
- POST：表示 "创建" 新资源，不具备幂等性（多次执行可能产生不同结果）。
它的核心思想是 "在目标 URI 下创建一个新的子资源"。
例如：POST /users 表示 "创建一个新用户，服务器会分配新的 ID"。
###### 使用场景：
- PUT 适用于：
    - 更新已知 URI 的资源（如修改已存在的用户、文章等）。
    - 上传文件（如PUT /files/image.jpg表示覆盖该图片）。
- POST 适用于：
    - 提交表单数据（如注册、登录）。
    - 创建新资源（服务器会返回新资源的 URI）。
    - 执行复杂操作（如支付、搜索等无明确资源对应的行为）
>实际开发中，部分后端可能未严格遵循这些语义（例如用POST处理更新），但遵循 HTTP 规范能让接口更清晰易懂。
## 调用接口：
- axios({})
- 使用原生XMLHttpRequest:
```js
// 1.实例化对象
const xhr=new XMLHttpRequest()
// 2.设置请求的方法和URL地址
xhr.open('GET','url')
// 3.监听事件，接受并使用数据
xhr.addEventListener('loadend',()=>{
  console.log(xhr.response)
})
// 4.发送请求
xhr.send()
```
注意：接口文档中的Body参数要写进请求体里

## XMLHttpRequest:
![alt text](image-36.png)
### XMLHttpRequest基本使用：
![alt text](image-37.png)
基础：
- JSON.parse()是JavaScript中用于将JSON字符串转换为JavaScript对象的方法。
- 通过JSON.stringify()方法实现将 JavaScript对象转换为JSON字符串。
### 查询参数的使用：
![alt text](image-38.png)
### 地区案例：
![alt text](image-39.png)
#### 1.生成查询参数：
##### URLSearchParams：
  URLSearchParams是JavaScript中用于处理URL查询字符串的API，toString()方法会将其转换为标准的查询字符串格式（`key=value&key2=value2`）。
示例：
```js
// 创建包含参数的实例
const params = new URLSearchParams({
  name: '张三',
  age: 25,
  hobby: ['篮球', '编程']
});

console.log(params.toString());
// 输出："name=张三&age=25&hobby=篮球&hobby=编程"
```
>数组参数会被转为多个 key=value 形式（如示例中的 hobby）
![alt text](image-40.png)
#### 2.调用接口+3.渲染数据：
![alt text](image-41.png)
### 数据提交核心步骤：
![alt text](image-42.png)
#### 数据提交具体例子：
![alt text](image-43.png)
![alt text](image-44.png)
请求体：载荷
请求头：标头中
## Promise:
![alt text](image-45.png)
#### 使用Promise+XMLHttpRequset实现获取省份案例：
1.核心功能：
![alt text](image-46.png)
2.异常处理：
![alt text](image-47.png)
## XHR+Promise实现简易版axios:
逻辑短路：`config.method||'Get'`,即：如果前面的为真则使用前面的，前面的为假则使用后面的。
1.简易版（获取省份列表）：
![alt text](image-48.png)
2.优化版（支持查询参数版（获取地区列表））：
![alt text](image-49.png)
![alt text](image-50.png)
3.继上面的优化版（注册用户版）：
![alt text](image-51.png)
![alt text](image-55.png)
![alt text](image-52.png)
#### 设置请求头:
`setRequestHeader()`
#### 自定义属性：
`<li data-code="">`
即：以data-开头，-后面随便输入
`e.target.dataset`可以查询到自定义属性的值
## 天气预报：
![alt text](image-59.png)
#### 一.默认查询北京天气
![alt text](image-58.png)
#### 二.城市查询：
![alt text](image-56.png)
通过lodash给函数添加防抖优化性能：
```js
_.debounce(function(){})
```
>数据是动态生成的时候需要绑定事件时要用到事件委托。
#### 三.点击查询城市天气：
![alt text](image-57.png)
## async和await:
![alt text](image-61.png)
![alt text](image-62.png)
>注意：在async中，不写await关键字，获取到的就是Promise对象(axios返回的是Promise对象)。

![alt text](image-60.png)
## eventloop:
![alt text](image-63.png)
![alt text](image-64.png)
![alt text](image-65.png)
![alt text](image-66.png)
`new Promise`是同步代码，里面更新状态（或者`then）是异步代码
## 商品案例：
![alt text](image-67.png)
在async里面：
![alt text](image-68.png)
## 学习反馈：
![alt text](image-69.png)
![alt text](image-70.png)
![alt text](image-71.png)
![alt text](image-74.png)
![alt text](image-73.png)
>选择新选项时的监听事件名称是：`change`.

>`<option value="">城市</option>`：这是一个默认的 `<option>` 选项。`value=""`表示该选项的值为空，显示的文本是 “城市”。通常在下拉框中，这样的默认选项用于提示用户选择，或者作为初始的未选择状态。
![alt text](image-72.png)
![alt text](image-75.png)

#### 收集表单数据常用方法：
```js
const form=document.querySelector('.info-form')
const data=serialize(form,{hash:true,empty:true})
```
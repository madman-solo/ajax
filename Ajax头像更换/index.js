// // 一。更改图片
// // 1.获取图片
// // 2.更改图片
// // 二。保存图片
// // 1.保存图片
// // 2.获取图片（刷新时）


// // 1.不点击确定，选择图片就更改+上传+保存
// const creator = "crazy-man"
// document.querySelector('#upload').addEventListener('change', function () {
//   // 一.更改图片
//   // 1.获取选择的文件
//   console.log(this.files[0]);
//   let newfile = this.files[0]
//   // 2.创建formData对象：
//   const data = new FormData()
//   data.append('avatar', newfile)
//   data.append('creator', creator)
//   // 3.发送ajax请求：
//   axios({
//     url: 'https://hmajax.itheima.net/api/avatar',
//     method: 'put',
//     data
//   }).then(res => {
//     console.log(res);
//     const url = res.data.data.avatar
//     document.querySelector('img').src = url
//     // 二.保存图片
//     localStorage.setItem('avatar', url)
//   })

// })
// const url = localStorage.getItem('avatar')
// url && (document.querySelector('img').src = url)



// 2.点击确定,才上传+保存
// 一.更改图片，只预览不上传：
const creator = 'crazy-man'
let newfile = null
document.querySelector('#upload').addEventListener('change', function () {
  // 1.获取选择的文件
  newfile = this.files[0]

  // 2.发送ajax请求：
  const url = URL.createObjectURL(newfile)
  url && (document.querySelector('img').src = url)
})
// 二.保存图片
document.querySelector(".check").addEventListener('click', function () {

  // 1.创建formData对象：
  const data = new FormData()
  data.append('avatar', newfile)
  data.append('creator', creator)
  // 2.上传图片：
  axios({
    url: 'https://hmajax.itheima.net/api/avatar',
    method: 'put',
    data
  }).then(res => {
    console.log(res);
    const url = res.data.data.avatar
    document.querySelector('img').src = url
    // 二.保存图片
    localStorage.setItem('avatar', url)
  })
})
const url = localStorage.getItem('avatar')
url && (document.querySelector('img').src = url)
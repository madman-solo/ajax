const ul = document.querySelector('.list')
const input = document.querySelector('.search')
let debounceTimer = null;
let cancelToken = null; // 用于取消之前的请求
const modal = new bootstrap.Modal(document.querySelector('#infoModal'))
async function show() {
  try {
    const res = await axios({
      url: 'https://hmajax.itheima.net/api/lol/search',
    })
    ul.innerHTML = '';
    res.data.data.forEach(e => {
      const url = e.icon;
      const title = e.title;
      const li = document.createElement('li');
      li.dataset.id = `${e.heroId}`;
      li.innerHTML = `
        <img src="${url}" alt="${title}" />
        <p>${title}</p> 
      `;
      ul.appendChild(li);
    })

  } catch (err) {
    console.log(err);

  }

}
document.addEventListener('DOMContentLoaded', () => {
  show();
});

async function search(value) {
  try {
    if (cancelToken) {
      cancelToken.cancel('取消之前的请求');
    }

    // 创建新的取消令牌
    cancelToken = axios.CancelToken.source();

    const res = await axios({
      url: 'https://hmajax.itheima.net/api/lol/search',
      params: {
        q: value
      },
      cancelToken: cancelToken.token // 关联取消令牌
    })

    const data = res.data.data || [];

    // 清空并重新渲染（双重保险）
    ul.innerHTML = '';
    data.forEach(e => {
      const url = e.icon;
      const title = e.title;
      // console.log(e);

      const li = document.createElement('li');
      li.dataset.id = `${e.heroId}`;
      li.innerHTML = `
        <img src="${url}" alt="${title}" />
        <p>${title}</p> 
      `;
      ul.appendChild(li);
    })

  } catch (err) {
    console.log(err);
  }
}

input.addEventListener('keyup', function () {
  const value = this.value.trim();
  if (!value) {
    alert('输入为空，请输入有效内容！')
  }
  // 防抖处理：用户停止输入300ms后才执行搜索
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    search(value);
  }, 300);
})
async function detailInfo(id) {
  try {
    const res = await axios({
      url: "https://hmajax.itheima.net/api/lol/info",
      params: {
        id
      }
    })
    // console.log(res);
    console.log(res.data.data.spells);
    console.log(res.data.data.skins);
    modal.show()

    document.querySelector('.modal-title').innerHTML = `${res.data.data.skins[0].heroName + res.data.data.skins[0].heroTitle}`//‘黑马之女安妮：
    document.querySelector('.img-thumbnail').src = `${res.data.data.skins[0].iconImg}`
    // TODO:随机数攻击条：
    // document.querySelector('.attack')攻击
    // document.querySelector('.defense ')fangyu
    // magic //mofa 
    // difficulty nandu
    document.querySelector('.modal-body p').innerHTML = `${res.data.data.skins[1].description}`
    // 显示弹框：
  }
  catch (err) {
    console.log(err);
  }
}
// 渲染页面时应该给每一个li 都添加一个id自定义属性
ul.addEventListener('click', function (e) {
  // const clickedLi = e.target.closest('li[data-id]');
  const clickedLi = e.target.closest('li');
  if (clickedLi) {
    const id = clickedLi.dataset.id || 1;
    console.log('点击了 ID 为', id, '的列表项');
    // 可以根据 id 执行后续操作，比如跳转到详情页等
    detailInfo(id);
  }
})
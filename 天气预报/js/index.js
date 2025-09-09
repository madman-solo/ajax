// 1.默认查询北京天气：
// 1.1 获取北京数据
function display(code) {
  hmAxios({
    url: 'https://hmajax.itheima.net/api/weather',
    params: { city: code || '110100' }
  })
    .then(res => {
      // console.log(res);
      console.log(res.data);
      const data = res.data
      // 1.2渲染数据
      document.querySelector('.area').innerHTML = data.area
      document.querySelector('.title').innerHTML =
        `
        <span class="date">${data.date}</span>
        <span class="calendar">农历&nbsp;
          <span class="dateLunar">${data.dateLunar}</span>
        </span>
      `
      document.querySelector('.weather-box').innerHTML = `
      <div class="weather-box">
      <div class="tem-box">
        <span class="temp">
          <span class="temperature">${data.temperature}</span>
          <span>°</span>
        </span>
      </div>
      <div class="climate-box">
        <div class="air">
          <span class="psPm25">${data.psPm25}</span>
          <span class="psPm25Level">${data.psPm25Level}</span>
        </div>
        <ul class="weather-list">
          <li>
            <img src="./imgs/小雨-line.png" class="weatherImg" alt="">
            <span class="weather">${data.weather}</span>
          </li>
          <li class="windDirection">${data.windDirection}</li>
          <li class="windPower">${data.windPower}</li>
        </ul>
      </div>
    </div>`
      document.querySelector('.today-weather').innerHTML = `
    <div class="today-weather">
      <div class="range-box">
        <span>今天：</span>
        <span class="range">
          <span class="weather">${data.todayWeather.weather}</span>
          <span class="temNight">${data.todayWeather.temNight}</span>
          <span>-</span>
          <span class="temDay">${data.todayWeather.temDay}</span>
          <span>℃</span>
        </span>
      </div>
      <ul class="sun-list">
        <li>
          <span>紫外线</span>
          <span class="ultraviolet">${data.todayWeather.ultraviolet}</span>
        </li>
        <li>
          <span>湿度</span>
          <span class="humidity">${data.todayWeather.humidity}</span>%
        </li>
        <li>
          <span>日出</span>
          <span class="sunriseTime">${data.todayWeather.sunriseTime}</span>
        </li>
        <li>
          <span>日落</span>
          <span class="sunsetTime">${data.todayWeather.sunsetTime}</span>
        </li>
      </ul>
    </div>
    `
      document.querySelector('.week-wrap').innerHTML = data.dayForecast.map(item => {
        return `
      <li class="item">
          <div class="date-box">
            <span class="dateFormat">${item.dateFormat}</span>
            <span class="date">${item.date}</span>
          </div>
          <img src="./imgs/多云.png" alt="" class="weatherImg">
          <span class="weather">${item.weather}</span>
          <div class="temp">
            <span class="temNight">${item.temNight}</span>-
            <span class="temDay">${item.temDay}</span>
            <span>℃</span>
          </div>
          <div class="wind">
            <span class="windDirection">${item.windDirection}</span>
            <span class="windPower">&lt;${item.windPower}</span>
          </div>
        </li>
      `
      })
    })
}
display()

// 2.城市查询
// 2.1防抖函数
const show = _.debounce(function () {
  // 2.2获取数据
  hmAxios({
    url: 'https://hmajax.itheima.net/api/weather/city',
    params: { city: this.value }
  }).then(res => {
    console.log(res);
    document.querySelector('.search-list').innerHTML = res.data.map(item => {
      return `<li class="city-item" data-code="${item.code}">${item.name}</li>`
    }).join('')
  })
})
document.querySelector('.search-city').addEventListener('input', show)
// 3.点击查询城市天气
// 3.1绑定事件
// 3.2获取城市编码
// 3.3查询城市天气，渲染
document.querySelector('.search-list').addEventListener('click', e => {
  if (e.target.classList.contains('city-item')) {
    const { code } = e.target.dataset
    // console.log(code);
    display(code)
    document.querySelector('.search-city').value = ''
  }
})
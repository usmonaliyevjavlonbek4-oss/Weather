const search = document.querySelector(".search")
const input = document.querySelector(".input")
const todayIconEl = document.querySelector('.weather-icon');
const todayTempEl = document.querySelector('.temp');
const cityNameEl = document.querySelector('.city');

let key = `4e6834ca28ff6ec8212ae50aa1282350
`





search.addEventListener("submit", (e) => {
  e.preventDefault()
  let api = `https://api.openweathermap.org/data/2.5/weather?q=${input.value}&appid={${key}}`
  AddWeather(api)

})



const AddWeather=(item)=>{
  cityNameEl.textContent="item.name"
  todayIconEl.textContent="item.main.temp"
}


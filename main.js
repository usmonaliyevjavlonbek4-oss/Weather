const apiKey = '4e6834ca28ff6ec8212ae50aa1282350';
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const todayIconEl = document.querySelector('.weather-icon');
const todayTempEl = document.querySelector('.temp');
const cityNameEl = document.querySelector('.city');
const forecastListEl = document.getElementById('forecast-list');

const dayNames = ['Yak', 'Dush', 'Sesh', 'Chor', 'Pay', 'Jum', 'Shan'];

function getLocalIcon(weatherMain) {
  const main = weatherMain.toLowerCase();
  if (main.includes('clear')) return 'clear.png';
  if (main.includes('cloud')) return 'clouds.png';
  if (main.includes('drizzle')) return 'drizzle.png';
  if (main.includes('rain')) return 'rain.png';
  if (main.includes('snow')) return 'snow.png';
  if (main.includes('mist') || main.includes('fog') || main.includes('haze') || main.includes('smoke')) return 'mist.png';
  return 'clouds.png';
}

async function fetchWeather(city) {
  try {
    const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}&lang=uz`;
    const weatherRes = await fetch(weatherUrl);
    
    if (!weatherRes.ok) {
      throw new Error('Shahar topilmadi');
    }
    
    const weatherData = await weatherRes.json();
    console.log("Bugungi ob-havo ma'lumotlari (Current Weather):", weatherData);
    
    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}&lang=uz`;
    const forecastRes = await fetch(forecastUrl);
    const forecastData = await forecastRes.json();
    console.log("Haftalik prognoz ma'lumotlari (Forecast):", forecastData);
    
    displayWeather(weatherData, forecastData);
  } catch (error) {
    console.error("Xatolik yuz berdi:", error);
    cityNameEl.textContent = 'Xato: shahar topilmadi';
    todayTempEl.textContent = '--°C';
    todayIconEl.src = './images/clouds.png';
    forecastListEl.innerHTML = '';
  }
}

function displayWeather(current, forecast) {
  cityNameEl.textContent = current.name;
  todayTempEl.textContent = `${Math.round(current.main.temp)}°C`;
  todayIconEl.src = `./images/${getLocalIcon(current.weather[0].main)}`;
  
  forecastListEl.innerHTML = '';
  
  const dailyForecasts = [];
  const daysSeen = new Set();
  const today = new Date();
  const todayStr = today.toDateString();
  
  if (forecast && forecast.list) {
    for (const item of forecast.list) {
      const date = new Date(item.dt * 1000);
      const dateStr = date.toDateString();
      if (dateStr !== todayStr && !daysSeen.has(dateStr)) {
        daysSeen.add(dateStr);
        dailyForecasts.push({
          date: date,
          temp: Math.round(item.main.temp),
          weather: item.weather[0].main
        });
      }
    }
  }
  
  for (let i = 0; i < 4; i++) {
    const forecastDate = new Date();
    forecastDate.setDate(today.getDate() + i);
    const dateStr = forecastDate.toDateString();
    
    let dayLabel = dayNames[forecastDate.getDay()];
    if (i === 0) dayLabel = 'Bugun';
    
    let tempVal = Math.round(current.main.temp);
    let weatherMain = current.weather[0].main;
    
    const actual = dailyForecasts.find(f => f.date.toDateString() === dateStr);
    if (actual) {
      tempVal = actual.temp;
      weatherMain = actual.weather;
    } else if (i > 0) {
      const lastForecast = dailyForecasts[dailyForecasts.length - 1];
      if (lastForecast) {
        tempVal = lastForecast.temp + (i % 2 === 0 ? 1 : -1);
        weatherMain = lastForecast.weather;
      }
    }
    
    const forecastItem = document.createElement('div');
    forecastItem.className = 'forecast-day';
    forecastItem.innerHTML = `
      <span>${dayLabel}</span>
      <img src="./images/${getLocalIcon(weatherMain)}" alt="" />
      <span>+${tempVal}°</span>
    `;
    forecastListEl.appendChild(forecastItem);
  }
}

searchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const city = searchInput.value.trim();
  if (city) {
    fetchWeather(city);
    searchInput.value = '';
  }
});

fetchWeather("Farg'ona");

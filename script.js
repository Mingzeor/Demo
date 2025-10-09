// 重庆天气预报应用
// 使用 OpenWeatherMap API 获取天气数据

// ⚠️ 重要：请将下面的 API_KEY 替换为您自己的 OpenWeatherMap API Key
// 您可以在 https://openweathermap.org/api 免费注册并获取 API Key
const API_KEY = 'YOUR_API_KEY_HERE';
const CITY_NAME = 'Chongqing';
const CITY_ID = '1814906'; // 重庆的城市ID
const UNITS = 'metric'; // 使用摄氏度
const LANG = 'zh_cn'; // 中文

// API URLs
const CURRENT_WEATHER_URL = `https://api.openweathermap.org/data/2.5/weather?id=${CITY_ID}&appid=${API_KEY}&units=${UNITS}&lang=${LANG}`;
const FORECAST_URL = `https://api.openweathermap.org/data/2.5/forecast?id=${CITY_ID}&appid=${API_KEY}&units=${UNITS}&lang=${LANG}`;

// DOM 元素
const loadingEl = document.getElementById('loading');
const errorEl = document.getElementById('error');
const weatherContentEl = document.getElementById('weather-content');

// 天气图标映射
function getWeatherIcon(iconCode) {
    const iconMap = {
        '01d': '☀️', '01n': '🌙',
        '02d': '⛅', '02n': '☁️',
        '03d': '☁️', '03n': '☁️',
        '04d': '☁️', '04n': '☁️',
        '09d': '🌧️', '09n': '🌧️',
        '10d': '🌦️', '10n': '🌧️',
        '11d': '⛈️', '11n': '⛈️',
        '13d': '❄️', '13n': '❄️',
        '50d': '🌫️', '50n': '🌫️'
    };
    return iconMap[iconCode] || '🌤️';
}

// 格式化日期
function formatDate(timestamp) {
    const date = new Date(timestamp * 1000);
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const weekday = weekdays[date.getDay()];
    return `${month}月${day}日 ${weekday}`;
}

// 显示错误信息
function showError(message) {
    loadingEl.style.display = 'none';
    errorEl.textContent = message;
    errorEl.style.display = 'block';
    weatherContentEl.style.display = 'none';
}

// 显示当前天气
function displayCurrentWeather(data) {
    document.getElementById('current-temp').textContent = `${Math.round(data.main.temp)}°C`;
    document.getElementById('weather-icon').textContent = getWeatherIcon(data.weather[0].icon);
    document.getElementById('weather-desc').textContent = data.weather[0].description;
    document.getElementById('feels-like').textContent = `${Math.round(data.main.feels_like)}°C`;
    document.getElementById('humidity').textContent = `${data.main.humidity}%`;
    document.getElementById('wind-speed').textContent = `${data.wind.speed} m/s`;
    document.getElementById('pressure').textContent = `${data.main.pressure} hPa`;
}

// 显示天气预报
function displayForecast(data) {
    const forecastContainer = document.getElementById('forecast-container');
    forecastContainer.innerHTML = '';
    
    // 过滤数据，获取每天中午12点的预报（或最接近的时间）
    const dailyForecasts = [];
    const processedDates = new Set();
    
    data.list.forEach(item => {
        const date = new Date(item.dt * 1000);
        const dateStr = date.toDateString();
        
        if (!processedDates.has(dateStr) && dailyForecasts.length < 5) {
            processedDates.add(dateStr);
            dailyForecasts.push(item);
        }
    });
    
    // 显示预报卡片
    dailyForecasts.forEach(forecast => {
        const forecastItem = document.createElement('div');
        forecastItem.className = 'forecast-item';
        
        const date = formatDate(forecast.dt);
        const temp = Math.round(forecast.main.temp);
        const icon = getWeatherIcon(forecast.weather[0].icon);
        const description = forecast.weather[0].description;
        const humidity = forecast.main.humidity;
        const windSpeed = forecast.wind.speed;
        
        forecastItem.innerHTML = `
            <div class="forecast-date">${date}</div>
            <div class="forecast-icon">${icon}</div>
            <div class="forecast-temp">${temp}°C</div>
            <div class="forecast-desc">${description}</div>
            <div class="forecast-details">
                湿度: ${humidity}% | 风速: ${windSpeed}m/s
            </div>
        `;
        
        forecastContainer.appendChild(forecastItem);
    });
}

// 获取天气数据
async function fetchWeatherData() {
    try {
        // 检查是否设置了 API Key
        if (API_KEY === 'YOUR_API_KEY_HERE') {
            showError('请在 script.js 文件中设置您的 OpenWeatherMap API Key。您可以在 https://openweathermap.org/api 免费注册并获取 API Key。');
            return;
        }
        
        // 获取当前天气
        const currentWeatherResponse = await fetch(CURRENT_WEATHER_URL);
        if (!currentWeatherResponse.ok) {
            throw new Error(`HTTP error! status: ${currentWeatherResponse.status}`);
        }
        const currentWeatherData = await currentWeatherResponse.json();
        
        // 获取天气预报
        const forecastResponse = await fetch(FORECAST_URL);
        if (!forecastResponse.ok) {
            throw new Error(`HTTP error! status: ${forecastResponse.status}`);
        }
        const forecastData = await forecastResponse.json();
        
        // 显示数据
        displayCurrentWeather(currentWeatherData);
        displayForecast(forecastData);
        
        // 隐藏加载提示，显示天气内容
        loadingEl.style.display = 'none';
        weatherContentEl.style.display = 'block';
        
    } catch (error) {
        console.error('获取天气数据失败:', error);
        showError(`获取天气数据失败: ${error.message}。请检查网络连接和 API Key 是否正确。`);
    }
}

// 页面加载完成后获取天气数据
document.addEventListener('DOMContentLoaded', () => {
    fetchWeatherData();
});

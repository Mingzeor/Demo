# 重庆天气预报网站

一个简单的单页面天气预报应用，用于显示中国重庆市的实时天气和未来几天的天气预报。

## 功能特点

- 显示重庆市当前实时天气信息
- 显示未来5天的天气预报
- 美观的渐变色界面设计
- 响应式布局，支持移动设备
- 详细的天气数据：温度、体感温度、湿度、风速、气压等

## 使用说明

### 1. 获取 API Key

本应用使用 [OpenWeatherMap API](https://openweathermap.org/api) 获取天气数据。

1. 访问 https://openweathermap.org/api
2. 点击 "Sign Up" 注册一个免费账户
3. 登录后，在 "API keys" 页面获取您的 API Key

### 2. 配置 API Key

打开 `script.js` 文件，找到第 7 行：

```javascript
const API_KEY = 'YOUR_API_KEY_HERE';
```

将 `YOUR_API_KEY_HERE` 替换为您从 OpenWeatherMap 获取的 API Key。

### 3. 运行网站

您可以通过以下任一方式运行网站：

**方法一：直接打开**
- 直接在浏览器中打开 `index.html` 文件

**方法二：使用本地服务器（推荐）**
```bash
# 使用 Python 3
python3 -m http.server 8080

# 或使用 Python 2
python -m SimpleHTTPServer 8080

# 然后在浏览器中访问 http://localhost:8080
```

## 文件结构

```
/
├── index.html    # 主页面结构
├── style.css     # 样式文件
├── script.js     # JavaScript 逻辑和 API 调用
└── README.md     # 说明文档
```

## 技术栈

- HTML5
- CSS3 (使用渐变和响应式设计)
- Vanilla JavaScript (使用 Fetch API)
- OpenWeatherMap API

## 截图

![天气预报网站](https://github.com/user-attachments/assets/1c608ada-1e2c-4241-9347-4d3794b049db)

## 注意事项

- 免费的 OpenWeatherMap API 每分钟有调用次数限制
- 确保网络连接正常
- 如果遇到 CORS 问题，请使用本地服务器运行
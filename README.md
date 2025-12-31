# RainCheck

RainCheck is a simple web application built using Node.js and Express.js that allows users to check whether it is expected to rain tomorrow in a given city. The application uses a public weather API to fetch forecast data and displays the result in a clean interface.

---

## Features

- Search weather forecast by city name
- Checks rain possibility for the next day
- Server-side API integration
- Dynamic rendering using EJS
- Environment variable support
- Basic error handling

---

## Tech Stack

- Node.js  
- Express.js  
- Axios  
- EJS  
- HTML & CSS  
- OpenWeatherMap API  

---

## Project Structure

project/
│
├── index.js
├── package.json
├── .env
│
├── public/
│ └── styles.css
│
└── views/
└── index.ejs


---

## Environment Setup

Create a `.env` file in the root directory and add:

WEATHER_API_KEY=your_api_key_here
PORT=3000


---

## How to Run the Project

1. Install dependencies  
npm install

2. Start the server  
nodemon index.js


3. Open the browser and visit  
http://localhost:3000


---

## API Used

OpenWeatherMap 5 Day / 3 Hour Forecast API

The API data is processed on the server to determine whether rain is expected the next day.

---

## Purpose of the Project

- Practice integrating public APIs
- Understand server-side development with Express
- Learn client-server communication using Axios
- Work with real-world API data
- Improve project structuring and backend logic

---

## Author

Shubham Panghal

import express from "express";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;
const apiKey = process.env.WEATHER_API_KEY;

// Serve static files (CSS)
app.use(express.static("public"));

// Set EJS as view engine
app.set("view engine", "ejs");

/*
  HOME ROUTE
  Shows input form
*/
app.get("/", (req, res) => {
  res.render("index", { result: null });
});

/*
  CHECK WEATHER ROUTE
  Determines if it will rain tomorrow
*/
app.get("/check", async (req, res) => {
  const city = req.query.city?.trim();

  // Validate input
  if (!city) {
    return res.render("index", {
      result: "❌ Please enter a city name.",
    });
  }

  try {
    const response = await axios.get(
      "https://api.openweathermap.org/data/2.5/forecast",
      {
        params: {
          q: `${city},IN`, // country added for better accuracy
          appid: apiKey,
          units: "metric",
        },
      }
    );

    const forecastList = response.data.list;

    // Get tomorrow's date (YYYY-MM-DD)
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowDate = tomorrow.toISOString().split("T")[0];

    // Check rain condition for tomorrow
    const willRainTomorrow = forecastList.some(item => {
      return (
        item.dt_txt.startsWith(tomorrowDate) &&
        item.weather[0].main.toLowerCase().includes("rain")
      );
    });

    const resultMessage = willRainTomorrow
      ? `🌧️ Yes, it will rain tomorrow in ${city}.`
      : `☀️ No rain expected tomorrow in ${city}.`;

    res.render("index", { result: resultMessage });

  } catch (error) {
    // Handle city not found
    if (error.response?.status === 404) {
      return res.render("index", {
        result: "❌ City not found. Please check spelling.",
      });
    }

    console.error("Unexpected Weather API Error:", error.message);

    res.render("index", {
      result: "❌ Unable to fetch weather data. Please try again later.",
    });
  }
});

// Start server
app.listen(port, () => {
  console.log(`🌦️ server running on port ${port}`);
});

import express from "express";
import axios from "axios";

const router = express.Router();

router.get("/", async (req, res) => {
    const {city} = req.query;

    if(!city){
        return res.status(400).json({message: "City is required"});
    }

    try {
        const response = await axios.get(
          "https://api.openweathermap.org/data/2.5/weather",
          {
            params: {
                q: city,
                appid: process.env.WEATHER_API_KEY,
                units: "metric",
            },  
          }
        );

        const data = {
            city: response.data.name,
            temperature: response.data.main.temp,
            condition: response.data.weather[0].description,
            humidity: response.data.main.humidity,
        };

        res.json(data);
    } catch (error) {
        res.status(404).json({message: "City not found"});
    }
});

export default router;
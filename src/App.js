import "./styles.css";

import UI from "./UI";
import getWeatherData from "./WeatherAPI";

UI.bindLocationFormEvent(handleLocationInput)
UI.displayData(await getWeatherData("Prague"))

async function handleLocationInput(location){
  const weatherData = await getWeatherData(location)
  UI.displayData(weatherData)
}
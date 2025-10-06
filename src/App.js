import "./styles.css";

import UI from "./UI";
import getWeatherData from "./WeatherAPI";

UI.bindLocationFormEvent(handleLocationInput)
UI.bindUnitSwap(handleTemperatureUnitSwap)

let cachedWeatherData;

async function handleLocationInput(location){
  UI.updateStatusDisplay("Loading...")
  const weatherData = await getWeatherData(location)
  if(!weatherData){
    UI.updateStatusDisplay(`Couldn't find a location named "${location}"`)
    return
  }

  UI.updateStatusDisplay("")
  cachedWeatherData = weatherData;
  UI.displayData(weatherData)
}

function handleTemperatureUnitSwap(){
  UI.displayData(cachedWeatherData)
}
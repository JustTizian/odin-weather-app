import { format } from "date-fns";

const locationForm = document.querySelector(".location-form");

function bindLocationFormEvent(handler) {
  locationForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const location = e.target.elements["location"].value;
    handler(location);
  });
}

const currentWeatherContainer = document.querySelector(".current-weather-area");
const todayWeatherContainer = document.querySelector(".today-weather-area");
const forecastWeatherContainer = document.querySelector(
  ".forecast-weather-area",
);



function createCurrentWeatherDisplay(currentData, address) {
  currentWeatherContainer.replaceChildren();
  const currentAddress = address;
  const currentIcon = currentData.icon;
  const currentTemp = currentData.temp;

  const addressDisplay = document.createElement("h2");
  addressDisplay.textContent = currentAddress;

  const iconDisplay = document.createElement("img");
  import(`./assets/${currentIcon}.png`).then((icon) => {
    iconDisplay.src = icon.default;
  });
  iconDisplay.classList.add("icon");

  const tempDisplay = document.createElement("h2");
  tempDisplay.textContent =
    formatTemperature(currentTemp) + getTemperatureUnit();

  currentWeatherContainer.append(addressDisplay, iconDisplay, tempDisplay);
}

function createTodayWeatherContainer(todayData) {
  todayWeatherContainer.replaceChildren();
  const todayTempMinMaxDisplay = document.createElement("h3");
  const todaySunriseDisplay = document.createElement("h3");
  const todaySunsetDisplay = document.createElement("h3");
  const todayHumidityDisplay = document.createElement("h3");
  const todayUVIndexDisplay = document.createElement("h3");

  todayTempMinMaxDisplay.textContent = `${formatTemperature(todayData.tempmin)}/${formatTemperature(todayData.tempmax)}${getTemperatureUnit()}`;
  todaySunriseDisplay.textContent = "Sunrise: " + todayData.sunrise;
  todaySunsetDisplay.textContent = "Sunset: " + todayData.sunset;
  todayHumidityDisplay.textContent = "Humidity: " + todayData.humidity;
  todayUVIndexDisplay.textContent = "UV Index: " + todayData.uvindex;

  todayWeatherContainer.append(
    todayTempMinMaxDisplay,
    todaySunriseDisplay,
    todaySunsetDisplay,
    todayHumidityDisplay,
    todayUVIndexDisplay,
  );
}

function createDayContainer(dayData) {
  const dayContainer = document.createElement("div");
  dayContainer.classList.add("area");
  dayContainer.style.border = "2px solid white"

  const dayWeekDay = format(new Date(dayData.datetimeEpoch * 1000), "EEE");

  const dayWeekDayDisplay = document.createElement("h3");
  const dayIconDisplay = document.createElement("img");
  const dayMinMaxTempDisplay = document.createElement("h3");

  dayWeekDayDisplay.textContent = dayWeekDay;
  import(`./assets/${dayData.icon}.png`).then((icon) => {
    dayIconDisplay.src = icon.default;
  });

  dayMinMaxTempDisplay.textContent = `${formatTemperature(dayData.tempmin)}/${formatTemperature(dayData.tempmax)}${getTemperatureUnit()}`;

  dayContainer.append(dayWeekDayDisplay, dayIconDisplay, dayMinMaxTempDisplay);
  return dayContainer;
}

const temperatureUnitButton = document.querySelector(".temperature-button");

let fahrenheit = false;

function displayData(data) {
  createCurrentWeatherDisplay(data.current, data.address);
  createTodayWeatherContainer(data.days[0]);

  forecastWeatherContainer.replaceChildren();
  data.days.forEach((day, index) => {
    if (index === 0) {
      return;
    }
    forecastWeatherContainer.append(createDayContainer(day));
  });
  temperatureUnitButton.style.display = "block"
  currentWeatherContainer.style.border = "2px solid white"
  todayWeatherContainer.style.border = "2px solid white"

}

function bindUnitSwap(handler) {
  temperatureUnitButton.addEventListener("click", () => {
    fahrenheit = !fahrenheit;
    handler();
  });
}

function formatTemperature(temperature) {
  if (fahrenheit) {
    return Math.round(temperature * (9 / 5) + 32);
  } else {
    return Math.round(temperature);
  }
}

function getTemperatureUnit() {
  if (fahrenheit) {
    return "°F";
  } else {
    return "°C";
  }
}

const statusDisplay = document.querySelector(".status-display")

function updateStatusDisplay(msg){
  statusDisplay.textContent = msg
}

export default {
  bindLocationFormEvent,
  bindUnitSwap,

  displayData,
  updateStatusDisplay
};

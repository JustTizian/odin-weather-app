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

function displayData(data) {
  console.log(data);

currentWeatherContainer.replaceChildren()
todayWeatherContainer.replaceChildren()
forecastWeatherContainer.replaceChildren()

  const currentDate = new Date(data.current.datetimeEpoch * 1000);
  const currentData = data.current;

  const currentTime = format(currentDate, "H:mm");
  const currentIcon = currentData.icon;
  const currentTemp = currentData.temp;

  const timeDisplay = document.createElement("h2");
  timeDisplay.textContent = currentTime;

  const iconDisplay = document.createElement("img");
  import(`./assets/${currentIcon}.png`).then((icon) => {
    iconDisplay.src = icon.default;
  });
  iconDisplay.classList.add("icon");

  const tempDisplay = document.createElement("h2");
  tempDisplay.textContent = currentTemp;

  currentWeatherContainer.append(timeDisplay, iconDisplay, tempDisplay);

  const todayData = data.days.shift();
  const todayTempMinMaxDisplay = document.createElement("h3");
  const todaySunriseDisplay = document.createElement("h3");
  const todaySunsetDisplay = document.createElement("h3");
  const todayHumidityDisplay = document.createElement("h3");
  const todayUVIndexDisplay = document.createElement("h3");

  todayTempMinMaxDisplay.textContent = `${todayData.tempmin}/${todayData.tempmax}`;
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

  data.days.forEach((day) => {
    const dayContainer = document.createElement("div");
    dayContainer.classList.add("area");

    const dayWeekDay = format(
      new Date(day.datetimeEpoch * 1000),
      "EEE",
    );

    const dayWeekDayDisplay = document.createElement("h3");
    const dayIconDisplay = document.createElement("img");
    const dayMinMaxTempDisplay = document.createElement("h3");

    dayWeekDayDisplay.textContent = dayWeekDay;
    import(`./assets/${day.icon}.png`).then((icon) => {
      dayIconDisplay.src = icon.default;
    });

    dayMinMaxTempDisplay.textContent = `${day.tempmin}/${day.tempmax}`;

    dayContainer.append(
      dayWeekDayDisplay,
      dayIconDisplay,
      dayMinMaxTempDisplay,
    );
    forecastWeatherContainer.append(dayContainer);
  });
}

export default {
  bindLocationFormEvent,

  displayData,
};

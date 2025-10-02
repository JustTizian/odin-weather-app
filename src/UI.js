const weatherDisplay = document.querySelector(".weather-display");
const statusBar = document.querySelector(".status-bar");

function updateStatusBar(msg) {
  statusBar.textContent = msg;
}

function displayData(data) {
  console.log(data);

  statusBar.textContent =
    "Showing Weather Information for: " + data.resolvedAddress;

  const currentData = data.current;
  const currentWeatherContainer = createGeneralWeatherContainer(currentData);
  currentWeatherContainer.classList.add("current-weather-container");

  const currentDayData = data.days.shift();
  const currentDayContainer = createGeneralWeatherContainer(currentDayData);
  currentDayContainer.classList.add("current-day-container");

  const twoWeeksForecastContainer = document.createElement("div");
  const twoWeeksForecastData = data.days;
  twoWeeksForecastContainer.classList.add("two-weeks-forecast-container");
  twoWeeksForecastData.forEach((dayData) => {
    twoWeeksForecastContainer.append(createGeneralWeatherContainer(dayData));
  });

  weatherDisplay.append(
    currentWeatherContainer,
    currentDayContainer,
    twoWeeksForecastContainer,
  );
}

function createGeneralWeatherContainer(data) {
  const generalWeatherContainer = document.createElement("div");
  generalWeatherContainer.classList.add("general-weather-container");

  const weekDayEl = document.createElement("h5");
  const dateEl = document.createElement("h5");
  const conditionImageEl = document.createElement("img");
  const conditionTextEl = document.createElement("h5");
  const temperatureEl = document.createElement("h5");

  weekDayEl.textContent = "Mon";
  dateEl.textContent = data.datetime;
  import(`./assets/${data.icon}.png`).then(
    (image) => (conditionImageEl.src = image.default),
  );
  console.log(`./assets/${data.icon}.png`);
  conditionTextEl.textContent = data.conditions;
  if (data.tempmin) {
    temperatureEl.textContent = `${data.tempmin} / ${data.tempmax}`;
  } else {
    temperatureEl.textContent = `${data.temp}`;
  }

  generalWeatherContainer.append(
    weekDayEl,
    dateEl,
    conditionImageEl,
    conditionTextEl,
    temperatureEl,
  );

  return generalWeatherContainer;
}

export default {
  updateStatusBar,
  displayData,
};

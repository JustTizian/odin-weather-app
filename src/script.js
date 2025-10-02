import "./styles.css";

async function getWeatherData(location) {
  try {
    logStartFetching();
    const response = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=PDKEABTA47LWKBUYXVZRLAMN6&include=current,days&elements=conditions,tempmax,tempmin,temp,datetime,icon&unitGroup=metric&iconSet=icons2`,
    );
    if (!response.ok) {
      console.log("Something went wrong..");
      return;
    } else {
      const data = await response.json();
      logFinishFetching();
      return {
        resolvedAddress: data.resolvedAddress,
        days: data.days,
        current: data.currentConditions,
      };
    }
  } catch (err) {
    console.log(err);
  }
}

const locationForm = document.querySelector(".location-form");

locationForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const location = e.target.elements["location"].value;
  getWeatherData(location).then((data) => displayData(data));
});

const currentWeatherContainer = document.querySelector(
  ".current-weather-container",
);

const currentDayContainer = document.querySelector(".current-day-container");

const twoWeeksForecastContainer = document.querySelector(
  ".two-weeks-forecast-container",
);

function displayData(data) {
  console.log(data);

  const currentData = data.current;
  currentWeatherContainer.append(createGeneralWeatherContainer(currentData));

  const currentDayData = data.days.shift();
  currentDayContainer.append(createGeneralWeatherContainer(currentDayData));

  const twoWeeksForecastData = data.days;
  twoWeeksForecastData.forEach((dayData) => {
    twoWeeksForecastContainer.append(createGeneralWeatherContainer(dayData));
  });
}

function logStartFetching() {
  console.log("Starting to fetch..");
}

function logFinishFetching() {
  console.log("Finished fetching.");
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

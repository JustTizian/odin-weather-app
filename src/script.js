import "./styles.css";

async function getWeatherData(location) {
  try {
    const response = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=PDKEABTA47LWKBUYXVZRLAMN6&include=days,current&elements=conditions,tempmax,tempmin,datetime&unitGroup=metric`,
    );
    if (!response.ok) {
      console.log("Something went wrong..");
      return;
    } else {
      const data = await response.json();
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

const displayContainer = document.querySelector(".weather-display");

function displayData(data) {
  console.log(data);
  const currentData = data.current;

  const currentConditions = document.createElement("p");
  currentConditions.textContent = currentData.conditions;
  const currentTemperature = document.createElement("p");
  currentTemperature.textContent = currentData.temp;

  displayContainer.append(currentConditions, currentTemperature);

  const fifthteenDaysForeacastData = data.days;
  fifthteenDaysForeacastData.forEach((day) => {
    const condition = document.createElement("p");
    condition.textContent = day.conditions;
    displayContainer.append(condition);
  });
}

/* const testData = {
  days:[
    {datetime: "2025-01-01", tempmax: 10, tempmin: -5, conditions: "Rain"},
    {datetime: "2025-01-02", tempmax: 12, tempmin: -7, conditions: "Rain"},
    {datetime: "2025-01-03", tempmax: 8, tempmin: -5, conditions: "Partially cloudy"},
    {datetime: "2025-01-04", tempmax: 4, tempmin: -10, conditions: "Rain, Partially cloudy"},
    {datetime: "2025-01-05", tempmax: 13, tempmin: 0, conditions: "Sun"}
  ]
}

console.log(testData) */

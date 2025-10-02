import "./styles.css";

import UI from "./UI";

async function getWeatherData(location) {
  try {
    UI.updateStatusBar("Loading...");
    const response = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=PDKEABTA47LWKBUYXVZRLAMN6&include=current,days&elements=conditions,tempmax,tempmin,temp,datetime,icon&unitGroup=metric&iconSet=icons2`,
    );
    if (!response.ok) {
      console.log("Something went wrong..");
      throw new Error("Couldn't fetch data..");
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
  getWeatherData(location).then((data) => {
    if (!data) {
      UI.updateStatusBar(
        "Couldn't fetch Data, please try again and make sure you typed in an actual City!",
      );
      return;
    }
    UI.displayData(data);
  });
});

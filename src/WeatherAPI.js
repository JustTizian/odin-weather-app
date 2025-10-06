export default async function getWeatherData(location) {
  try {
    console.log("Loading...")
    const response = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/next5days?unitGroup=metric&elements=datetimeEpoch%2Cname%2Caddress%2CresolvedAddress%2Ctempmax%2Ctempmin%2Ctemp%2Chumidity%2Cuvindex%2Csunrise%2Csunset%2Cconditions%2Cicon&include=days%2Ccurrent&key=PDKEABTA47LWKBUYXVZRLAMN6&contentType=json`,
    );
    if (!response.ok) {
      console.log("Something went wrong..");
      throw new Error("Couldn't fetch data..");
    } else {
      const data = await response.json();
      console.log("Loaded.")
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

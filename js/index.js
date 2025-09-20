let days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

let months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

let tempUnit = "C";
let currentCity = "cairo";
document.getElementById("rowData").addEventListener("click", function (e) {
  if (e.target && e.target.id === "tempBtn") {
    tempUnit = tempUnit === "C" ? "F" : "C";
    apiSreach(currentCity);
  }
});

let searchInput = document.getElementById("searchInput");

// let contactLink = document.getElementById("contactLink");

// let homeLink = document.getElementById("homeLink");

async function apiSreach(cityName) {
  let response = await fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=d5d07ea4ffdb43288c804046251909&q=${cityName}&days=3&aqi=no&alerts=no`
  );
  let data = await response.json();
  console.log(data);
  currentCity = cityName;
  displayCurrent(data);
  displayOtherDays(data);
}
apiSreach("cairo");
setInterval(() => {
  apiSreach("cairo");
}, 600000);

function displayCurrent(data) {
  let date = data.location.localtime.split(" ")[0];
  let jsDays = new Date(date);
  let getDays = days[jsDays.getDay()]; // get the day name of today
  let getMonths = months[jsDays.getMonth()]; //get months name
  let getDayNumber = jsDays.getDate(); // to get the day number of today
  let cityName = data.location.name; // to get city name
  let tempOnCelsius = data.current.temp_c; // to get degree on celsius
  let tempOnFahernhite = data.current.temp_f;
  let partlyCloudIcon = data.current.condition.icon; // to get icon of partly cloud
  let partlyCloudText = data.current.condition.text; // to get the text of partly cloud
  let chanceOfRain = data.forecast.forecastday[0].day.daily_chance_of_rain; // to detemine daily chance of rain
  let windSpeed = data.current.wind_kph; // to get the wind speed
  let windDirection = data.current.wind_dir; // to get the wid direction

  let tempDisplay =
    tempUnit === "C" ? `${tempOnCelsius}&deg;C ` : `${tempOnFahernhite}&deg;F`;

  let displayContent = `
  <div class="item col-lg-4">
            <div
              class="card-header d-flex justify-content-between px-2"
            >
              <span>${getDays}</span>
              <span>${getDayNumber} ${getMonths}</span>
            </div>
            <div class="card-body">
              <p class="m-0 py-2 city">${cityName}</p>
      <h1 class="text-white m-0 display-1">${tempDisplay}</h1>
              <button id="tempBtn" class="btn btn-info d-block">${
                tempUnit === "C" ? "Show °F" : "Show °C"
              }</button>
              <img class=" pt-3" src="https:${partlyCloudIcon}" alt="">
              <p class=" text-info m-0">${partlyCloudText}</p>
            </div>
            <div class="card-footer">
              <span><i class="bi bi-cloud-drizzle"></i> ${chanceOfRain}%</span>
              <span><i class="fa-solid fa-wind"></i> ${windSpeed}Km/h</span>
              <span><i class="bi bi-compass"></i> ${windDirection}</span>
            </div>
          </div>
  `;

  document.getElementById("rowData").innerHTML = displayContent;
}

function displayOtherDays(data) {
  // let day1 = data.location.localtime.split(" ")[1];
  // let day2 = data.location.localtime.split(" ")[2];
  // let icon1 = data.forecast.forecastday[1].day.condition.icon;

  let content = "";

  for (let i = 1; i < data.forecast.forecastday.length; i++) {
    let day = data.forecast.forecastday[i].date;
    let jsDays = new Date(day);
    let getDays = days[jsDays.getDay()];
    let icon = data.forecast.forecastday[i].day.condition.icon;
    let maxTempOnCelsius = data.forecast.forecastday[i].day.maxtemp_c;
    let minTempOnCelsius = data.forecast.forecastday[i].day.mintemp_c;
    let text = data.forecast.forecastday[i].day.condition.text;

    content += `
    <div class="item col-lg-4">
            <div
              class="card-header d-flex justify-content-between px-2"
            >
              <span class=" mx-auto">${getDays}</span>
            </div>
            <div class="card-body">
              <p class="m-0 py-2 city"></p>
      <h1 class="text-white m-0 display-1"></h1>
              <img class=" d-block pt-3 mx-auto" src="https:${icon}" alt="">
              <p class="m-0 text-center text-white max-temp">${maxTempOnCelsius}&deg;C</p>
              <small class=" d-block text-center">${minTempOnCelsius}&deg;C</small>
            </div>
            <div class="card-footer">
              <p class="text-info text-center">${text}</p>
            </div>
          </div>
    `;
  }
  document.getElementById("rowData").innerHTML += content;
}

function searchCity() {
  let inputValue = searchInput.value.trim();
  if (inputValue) {
    apiSreach(inputValue);
  }
}

function getAndDisplayWeather() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      function (position) {
        let lan = position.coords.latitude;
        let lon = position.coords.longitude;
        let coordnates = lan + "," + lon;
        apiSreach(coordnates);
      },
      function (error) {
        console.error("error getting location", error);
        apiSreach("cairo");
      }
    );
  }
}

onload = getAndDisplayWeather();

// if (contactLink) {
//   contactLink.addEventListener("click", function () {
//     location.href = "contact.html";
//   });
// }
// if (homeLink) {
//   homeLink.addEventListener("click", function () {
//     location.href = "index.html";
//   });
// }

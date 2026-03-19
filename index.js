function search(event) {
  event.preventDefault();
  let searchInputElement = document.querySelector("#search-input");
  let cityElement = document.querySelector("#current-city");

  if (searchInputElement.value) {
    cityElement.innerHTML = searchInputElement.value;
  }
}

function formatDate(date) {
  let minutes = date.getMinutes();
  let hours = date.getHours();
  let day = date.getDay();

  if (hours < 10) {
    hours = `0${hours}`;
  }

  if (minutes < 10) {
    minutes = `0${minutes}`;
  }

  let days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  let formattedDay = days[day];
  return `${formattedDay} ${hours}:${minutes}`;
}

let searchForm = document.querySelector("#search-form");
searchForm.addEventListener("submit", search);

let currentDateElement = document.querySelector("#current-date");
let currentDate = new Date();

currentDateElement.innerHTML = formatDate(currentDate);

let city = "Sydney";
let apiKey = "f4937b1tf9e8b3c01b4d12faebo412b1";
let apiURL = `https://api.shecodes.io/weather/v1/current?query=${city}&key=${apiKey}`;

function displayTemperature(response) {
  let temperatureElement = document.querySelector("#temperature");
  let temperature = Math.round(response.data.temperature.current);
  let city = response.data.city;
  let description = response.data.condition.description;
  let detailsElement = document.querySelector(".current-details");
  let currentDate = new Date();
  let formattedDate = formatDate(currentDate);

  temperatureElement.innerHTML = temperature;
  let cityElement = document.querySelector("#current-city");
  cityElement.innerHTML = city;
  detailsElement.innerHTML = `<span id="current-date">${formattedDate}</span>, ${description} <br />Humidity: <strong>${response.data.temperature.humidity}%</strong>, Wind: <strong>${response.data.wind.speed}km/h</strong>`;
}

axios.get(apiURL).then(displayTemperature);

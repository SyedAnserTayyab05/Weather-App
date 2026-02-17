
const apiKey = "e6421780c9211fe8220b71eea41b058e";

const searchButton = document.getElementById("weatherBtn");
const resultDiv = document.getElementById("weatherResult");
const cityInput = document.getElementById("cityInput");

searchButton.addEventListener("click", getWeather);

function getWeather() {
  const city = cityInput.value.trim();

  //Empty input check
  if (city === "") {
    showMessage("⚠️ Please enter a city name.", "error");
    return;
  }

  //City name validation (ONLY letters & spaces)
  const cityRegex = /^[A-Za-z\s]+$/;

  if (!cityRegex.test(city)) {
    showMessage(
      "⚠️ Please enter a valid city name only (letters and spaces).",
      "error"
    );
    return;
  }

  showMessage("🔍 Fetching weather data...", "loading");

  fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
  )
    .then(response => {
      if (!response.ok) {
        throw new Error("City not found");
      }
      return response.json();
    })
    .then(data => {
      if (!data || !data.main || !data.weather) {
        throw new Error("Invalid data");
      }

      resultDiv.innerHTML = `
        <h3>🌍 ${data.name}</h3>
        <p>🌡️ Temperature: ${data.main.temp}°C</p>
        <p>☁️ Condition: ${data.weather[0].description}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
      `;
    })
    .catch(() => {
      showMessage(
        "❌ Unable to fetch weather. Please check the city name.",
        "error"
      );
    });
}


function showMessage(message, type) {
  let color = "#333";

  if (type === "error") color = "#d32f2f";
  if (type === "loading") color = "#5c6bc0";

  resultDiv.innerHTML = `<p style="color:${color};">${message}</p>`;
}

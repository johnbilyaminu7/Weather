const weather = document.querySelector(".weather");
const cityinput = document.querySelector(".cityinput");
const card = document.querySelector(".card");
const apikey = "b7c17762ad14592f41642d55918e9e62";

weather.addEventListener("submit", async event => {
    event.preventDefault();
    const city = cityinput.value;

    if (city) {
        try {
            const WeatherData = await getWeatherData(city);
            displayweatherData(WeatherData);
        } catch (error) {
            console.error(error);
            displayError(error);
        }
    } else {
        displayError("Please Enter A City");
    }
});
async function getWeatherData(city) {
    const apiURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`;
    const responds = await fetch(apiURL);
    if (!responds.ok) {
        throw new Error("Could Not Fetch Weather Data.");
    }
    return await responds.json();
}
function displayweatherData(data) {
    const {
        name: city,
        main: { temp, humidity },
        weather: [{ description, id }]
    } = data;
    card.textContent = "";
    card.style.display = "flex";

    const citydisplay = document.createElement("h1");
    const tempdisplay = document.createElement("p");
    const humiditydisplay = document.createElement("p");
    const disdisplay = document.createElement("p");
    const weatheremoji = document.createElement("p");

    citydisplay.textContent = city;
    tempdisplay.textContent = `${(temp - 273.15).toFixed(1)}°C`;
    humiditydisplay.textContent = `humidity: ${humidity}%`;
    disdisplay.textContent = description;
    weatheremoji.textContent = getweatheremoji(id);

    citydisplay.classList.add("citydisplay");
    tempdisplay.classList.add("tempdisplay");
    humiditydisplay.classList.add("humiditydisplay");
    disdisplay.classList.add("disdisplay");
    weatheremoji.classList.add("weatheremoji");

    card.appendChild(citydisplay);
    card.appendChild(tempdisplay);
    card.appendChild(humiditydisplay);
    card.appendChild(disdisplay);
    card.appendChild(weatheremoji);
}
function getweatheremoji(weatherId) {
    if (weatherId >= 200 && weatherId < 300) {
        return "⛈️";
    } else if (weatherId >= 300 && weatherId < 400) {
        return "🌧️";
    } else if (weatherId >= 500 && weatherId < 600) {
        return "🌦️";
    } else if (weatherId >= 600 && weatherId < 700) {
        return "❄️";
    } else if (weatherId >= 700 && weatherId < 800) {
        return "💨";
    } else if (weatherId === 800) {
        return "☀️";
    } else if (weatherId >= 801 && weatherId < 810) {
        return "☁️";
    } else {
        return "❓";
    }
}
function displayError(message) {
    const errordisplay = document.createElement("p");
    errordisplay.textContent = message;
    errordisplay.classList.add(".errordisplay");

    card.textContent = "";
    card.style.display = "flex";
    card.appendChild(errordisplay);
}

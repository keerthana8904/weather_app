let button = document.getElementById("search");

button.addEventListener("click", getWeather);

async function getWeather() {
    let city = document.getElementById("cityName").value.trim();
    let result = document.getElementById("result");

    result.innerHTML = "";

    if (city === "") {
        result.innerHTML = "<p style='color:red;'>Enter a city</p>";
        return;
    }

    try {
        //  Get latitude & longitude
        let geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);
        let geoData = await geoRes.json();

        if (!geoData.results) {
            result.innerHTML = "<p style='color:red;'>City not found</p>";
            return;
        }

        let lat = geoData.results[0].latitude;
        let lon = geoData.results[0].longitude;

        // Get weather data
        let weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
        let weatherData = await weatherRes.json();

        let temp = weatherData.current_weather.temperature;
        let wind = weatherData.current_weather.windspeed;

        //  Display result
        result.innerHTML = `
            <h2 style="color:blue;font-size:40px">${city}</h2>
            <p> 🌡 Temperature: ${temp}°C</p>
            <p>💨 Wind Speed: ${wind} km/h</p>
        `;

    } catch (err) {
        console.log(err);
        result.innerHTML = "<p style='color:red;'>Something went wrong</p>";
    }
}
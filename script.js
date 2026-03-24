// “Geocoding API is used to convert a city name into latitude and longitude, which are required to fetch weather data.”
let button = document.getElementById("search");

button.addEventListener("click", randomFun);

async function randomFun(){
    console.log("clicked");
     await getWeather(); //1. async function it will return a promise so we shd wait
    console.log("completed");
}

async function getWeather() {

    
    let city = document.getElementById("cityName").value.trim().toUpperCase();
    let result = document.getElementById("result");


    result.innerHTML = "";

    // Empty check
    if (city === "") {
        result.innerHTML = "<p style='color:red;'>Enter a city</p>";
        return;
    }
    //2. shown loading when fetching is in progress
     result.innerHTML = `
            <p style="color:brown;">Loading.....</p>
        `;

    try {
        // Get lat & lon
        let geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`); 
        let geoData = await geoRes.json();

        if (!geoData.results) {
            result.innerHTML = "<p style='color:red;'>City not found</p>";
            return;
        }

        let lat = geoData.results[0].latitude;
        let lon = geoData.results[0].longitude;

        // Get weather
        let weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
        let weatherData = await weatherRes.json();

        //showing loading
        let temp = weatherData.current_weather.temperature;
        let wind = weatherData.current_weather.windspeed;

        // Show result
        result.innerHTML = `
            <h2 style="color:blue;font-size:40px">${city}</h2>
            <p>🌡 Temperature: ${temp}°C</p>
            <p>💨 Wind Speed: ${wind} km/h</p>
        `;

    } catch (err) {
        // Error case
        result.innerHTML = "<p style='color:red;'>Something went wrong</p>";
    }
}
const cityInput=document.querySelector("#city-input");
const searchBtn=document.querySelector("#search-btn");
const statusMsg=document.querySelector("#status-msg");
const cityName=document.querySelector("#city-name");
const tempDisplay=document.querySelector("#temp-display");
const windDisplay=document.querySelector("#wind-display");
const adviceDisplay=document.querySelector("#advice-display")
async function checkWeather(){
        cityName.textContent = "";
        tempDisplay.textContent = "";
        windDisplay.textContent = "";
        adviceDisplay.textContent = "";
    const city= cityInput.value.trim();
    if (city===""){
        statusMsg.textContent="City not found input the correct name";
        statusMsg.style.color="red";
        return;
    } 
    statusMsg.textContent="Searching for city";
    statusMsg.style.color="black";
    try{
        const geoUrl=`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
        const geoResponse= await fetch(geoUrl);
        const geoData= await geoResponse.json()
        if(!geoData.results){
            statusMsg.textContent = "City not found! Check the spelling.";
            statusMsg.style.color = "red";
            return;
        }
        const location= geoData.results[0];
        // 1. Build the Weather URL using the exact GPS numbers from Runner 1
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current_weather=true`;

        // 2. Send Runner 2 to fetch the weather and unpack the JSON box
        const weatherResponse = await fetch(weatherUrl);
        const weatherData = await weatherResponse.json();

        // 3. Clear the "Searching..." message and show the real weather!
        statusMsg.textContent = "";
        cityName.textContent = `${location.name}, ${location.country}`;
        tempDisplay.textContent = `Temperature: ${weatherData.current_weather.temperature} °C`;
        windDisplay.textContent = `Wind Speed: ${weatherData.current_weather.windspeed} km/h`;
        statusMsg.style.color = "green";
        const temperature= weatherData.current_weather.temperature;
        if(temperature>=28){
            adviceDisplay.textContent="It's hot today! Stay hydrated ☀️";
        } else if(temperature<=16){
            adviceDisplay.textContent="Chilly weather! Grab a jacket 🧥";
        } else{
            adviceDisplay.textContent="Comfortable weather outside! 🌤️";
        }
    } catch (error) {
        statusMsg.textContent = "Network error! Check your internet connection.";
        statusMsg.style.color = "red";

    }
}
searchBtn.addEventListener("click", checkWeather);
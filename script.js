const apiKey = "853426304f73bdecd58fff38b3403767";

async function getWeather() {

    const city = document.getElementById("cityInput").value.trim();

    const weatherResult = document.getElementById("weatherResult");
    const errorMessage = document.getElementById("errorMessage");

    if(city === ""){
        errorMessage.innerText = "Please enter a city name.";
        weatherResult.classList.add("hidden");
        return;
    }

    try{

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        if(!response.ok){
            throw new Error("City not found");
        }

        const data = await response.json();

        document.getElementById("cityName").innerText =
            `${data.name}, ${data.sys.country}`;

        document.getElementById("temperature").innerText =
            `${Math.round(data.main.temp)}°C`;

        document.getElementById("description").innerText =
            data.weather[0].description;

        document.getElementById("humidity").innerText =
            `${data.main.humidity}%`;

        document.getElementById("wind").innerText =
            `${data.wind.speed} m/s`;

        document.getElementById("weatherIcon").src =
            `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

        weatherResult.classList.remove("hidden");
        errorMessage.innerText = "";

    } catch(error){

        weatherResult.classList.add("hidden");
        errorMessage.innerText = "City not found. Try again.";

    }
}

document.getElementById("cityInput").addEventListener("keypress", function(event){
    if(event.key === "Enter"){
        getWeather();
    }
});
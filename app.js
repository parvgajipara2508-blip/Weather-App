const inputBox = document.querySelector('.input-box');
const searchBtn = document.getElementById('search-btn');
const weather_img = document.querySelector('.weatherImg');
const temerature = document.querySelector('.temperature');
const description = document.querySelector('.description');
const humidity = document.querySelector('.humidity-temp');
const windSpeed = document.querySelector('.wind-speed');
const location_not_found = document.querySelector('.location-not-found');
const weather_body = document.querySelector('.weather-body');

async function chechWeather(city) {
    const api_key = "8a2e8657e47a173a8745c67d91867248";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`

    const weather_data = await fetch(`${url}`).then(responce => responce.json());

    if (weather_data.cod === `404`) {
        location_not_found.style.display = "flex";
        weather_body.style.display = "none"
        return;
    }
    location_not_found.style.display = "none";
    weather_body.style.display = "flex";


    temerature.innerHTML = `${Math.round(weather_data.main.temp - 273.5)}°C`
    description.innerHTML = `${weather_data.weather[0].description}`;
    humidity.innerHTML = `${weather_data.main.humidity}%`;
    windSpeed.innerHTML = `${weather_data.wind.speed}Km/H`;

    switch (weather_data.weather[0].main) {
        case 'Clouds':
            weather_img.src = "assest/cloud.png";
            break;
        case 'Clear':
            weather_img.src = "assest/clear.png";
            break;
        case 'Rain':
            weather_img.src = "assest/rain.png";
            break;
        case 'Mist':
            weather_img.src = "assest/mist.png";
            break;
        case 'Snow':
            weather_img.src = "assest/snow.png";
            break;

    }
}


searchBtn.addEventListener('click', () => {
    chechWeather(inputBox.value);
})
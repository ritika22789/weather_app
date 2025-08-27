const apiKey = "8a922897057f57aa64cb5fc33f87dae4";
const url = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
  const response = await fetch(url + city + `&appid=${apiKey}`);
  let data = await response.json();

  console.log(data);

  document.querySelector(".city").innerHTML = data.name;
  document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
  document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
  document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";

  if(data.weather[0].main == 'Clouds'){
    weatherIcon.src = "assets/cloud.png";
  }
  else if (data.weather[0].main == "Snow") {
    weatherIcon.src = "assets/snow.png";
  }
  else if (data.weather[0].main == "Rain") {
    weatherIcon.src = "assets/rain.png";
  }
  else if(data.weather[0].main=="Clear"){
    weatherIcon.src = "./assets/clear.png"
  }
}

searchBtn.addEventListener("click", () => {
  checkWeather(searchBox.value);
});


document.addEventListener("keypress",(e)=>{
    if(e.key==="Enter"){
        searchBtn.click();
    }
})




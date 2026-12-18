import { currentWeather, formatWeatherData } from "./weatherAPI.js";
import { showResult, updateResultDOM } from "./DOM.js";
import { convertToCelsius, convertToFahrenheit } from "./tempConvertor.js";

let formattedData;

async function getWeather(e){
    e.preventDefault();

    const location = e.target.location.value;

    const weather = await currentWeather(location);
    formattedData = formatWeatherData(weather.getData());

    showResult(formattedData)

}

function toggle(e){
    
    if(!e.target.classList.contains("toggle-button")){
        return
    }

    let convertedTemp;
    let data = formattedData.currentConditions;

    if (formattedData.tempUnit === "Fahrenheit"){
        formattedData.tempUnit = "Celsius"
        convertedTemp = convertToCelsius(data.temp);

    }
    else if (formattedData.tempUnit === "Celsius"){
        formattedData.tempUnit = "Fahrenheit"
        convertedTemp = convertToFahrenheit(data.temp);

    }

    data.temp = convertedTemp;
    updateResultDOM(formattedData)
}

const form = document.querySelector("#weather-form");
form.addEventListener("submit",getWeather)

const toggleButton = document.querySelector("body")
toggleButton.addEventListener("click",toggle)

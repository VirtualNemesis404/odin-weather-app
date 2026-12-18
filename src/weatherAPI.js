
export async function currentWeather(location){

    const endpoint = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=us&include=current&elements=datetime,temp,humidity,windspeed,conditions`

    const response =  await fetch(endpoint);
    const data = await response.json()

    const getData = () => data;
    
    return {getData}

}

export function formatWeatherData(data){

    const currentConditions = data.currentConditions

    return {
        address : data.address,
        tempUnit: "Fahrenheit",
        currentConditions:{
            weather : currentConditions.conditions,
            temp : currentConditions.temp,
        }
    }

}


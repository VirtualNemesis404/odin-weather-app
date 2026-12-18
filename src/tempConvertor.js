function round(number,fractionDigits=0){
    return Number(number.toFixed(fractionDigits));
}


export const convertToCelsius = (temp) => {
    return round((temp-32) * 5/9,1); 
};

export const convertToFahrenheit = (temp) => {
    return round((temp * 9/5) + 32,1);
};


export function showResult(data){
    const resultContainer = document.querySelector(".result-container")

    if(resultContainer){
        resultContainer.remove()
    }

    const body = document.body;

    const div = document.createElement("div");
    div.classList.add("result-container");
    body.append(div);

    const resultHeader = document.createElement("div");
    resultHeader.classList.add("result-header");

    const title = document.createElement("h3");
    title.textContent = `Current Weather for ${(data.address).at(0).toUpperCase() + (data.address).slice(1)}`;

    const toggleButton = document.createElement("button");
    toggleButton.classList.add("btn");
    toggleButton.classList.add("toggle-button");
    toggleButton.textContent = "convert";

    resultHeader.append(title,toggleButton)
    div.append(resultHeader)

    const currentWeather = data.currentConditions

    for (let key in currentWeather){

        const item = document.createElement("p");
        item.classList.add("result-item");
        item.textContent = `${key}: ${currentWeather[key]}`;
        if (key === "temp"){
            item.textContent = `${key}: ${currentWeather[key]}°${data.tempUnit[0]}`;
        }
        div.append(item)
    }

}

export function updateResultDOM(data){
    const resultContainer = document.querySelector(".result-container")
    resultContainer.remove()
    showResult(data)
}
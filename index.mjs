/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ var __webpack_modules__ = ({

/***/ "./src/DOM.js"
/*!********************!*\
  !*** ./src/DOM.js ***!
  \********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   showResult: () => (/* binding */ showResult),\n/* harmony export */   updateResultDOM: () => (/* binding */ updateResultDOM)\n/* harmony export */ });\n\nfunction showResult(data){\n    const resultContainer = document.querySelector(\".result-container\")\n\n    if(resultContainer){\n        resultContainer.remove()\n    }\n\n    const body = document.body;\n\n    const div = document.createElement(\"div\");\n    div.classList.add(\"result-container\");\n    body.append(div);\n\n    const resultHeader = document.createElement(\"div\");\n    resultHeader.classList.add(\"result-header\");\n\n    const title = document.createElement(\"h3\");\n    title.textContent = `Current Weather for ${(data.address).at(0).toUpperCase() + (data.address).slice(1)}`;\n\n    const toggleButton = document.createElement(\"button\");\n    toggleButton.classList.add(\"btn\");\n    toggleButton.classList.add(\"toggle-button\");\n    toggleButton.textContent = \"convert\";\n\n    resultHeader.append(title,toggleButton)\n    div.append(resultHeader)\n\n    const currentWeather = data.currentConditions\n\n    for (let key in currentWeather){\n\n        const item = document.createElement(\"p\");\n        item.classList.add(\"result-item\");\n        item.textContent = `${key}: ${currentWeather[key]}`;\n        if (key === \"temp\"){\n            item.textContent = `${key}: ${currentWeather[key]}°${data.tempUnit[0]}`;\n        }\n        div.append(item)\n    }\n\n}\n\nfunction updateResultDOM(data){\n    const resultContainer = document.querySelector(\".result-container\")\n    resultContainer.remove()\n    showResult(data)\n}//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvRE9NLmpzIiwibWFwcGluZ3MiOiI7Ozs7OztBQUNPO0FBQ1A7O0FBRUE7QUFDQTtBQUNBOztBQUVBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0EsK0NBQStDLDZEQUE2RDs7QUFFNUc7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTs7QUFFQTs7QUFFQTtBQUNBO0FBQ0EsOEJBQThCLElBQUksSUFBSSxvQkFBb0I7QUFDMUQ7QUFDQSxrQ0FBa0MsSUFBSSxJQUFJLG9CQUFvQixHQUFHLGlCQUFpQjtBQUNsRjtBQUNBO0FBQ0E7O0FBRUE7O0FBRU87QUFDUDtBQUNBO0FBQ0E7QUFDQSIsInNvdXJjZXMiOlsid2VicGFjazovL29kaW4td2VhdGhlci1hcHAvLi9zcmMvRE9NLmpzPzFmZGEiXSwic291cmNlc0NvbnRlbnQiOlsiXG5leHBvcnQgZnVuY3Rpb24gc2hvd1Jlc3VsdChkYXRhKXtcbiAgICBjb25zdCByZXN1bHRDb250YWluZXIgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiLnJlc3VsdC1jb250YWluZXJcIilcblxuICAgIGlmKHJlc3VsdENvbnRhaW5lcil7XG4gICAgICAgIHJlc3VsdENvbnRhaW5lci5yZW1vdmUoKVxuICAgIH1cblxuICAgIGNvbnN0IGJvZHkgPSBkb2N1bWVudC5ib2R5O1xuXG4gICAgY29uc3QgZGl2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICBkaXYuY2xhc3NMaXN0LmFkZChcInJlc3VsdC1jb250YWluZXJcIik7XG4gICAgYm9keS5hcHBlbmQoZGl2KTtcblxuICAgIGNvbnN0IHJlc3VsdEhlYWRlciA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gICAgcmVzdWx0SGVhZGVyLmNsYXNzTGlzdC5hZGQoXCJyZXN1bHQtaGVhZGVyXCIpO1xuXG4gICAgY29uc3QgdGl0bGUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiaDNcIik7XG4gICAgdGl0bGUudGV4dENvbnRlbnQgPSBgQ3VycmVudCBXZWF0aGVyIGZvciAkeyhkYXRhLmFkZHJlc3MpLmF0KDApLnRvVXBwZXJDYXNlKCkgKyAoZGF0YS5hZGRyZXNzKS5zbGljZSgxKX1gO1xuXG4gICAgY29uc3QgdG9nZ2xlQnV0dG9uID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImJ1dHRvblwiKTtcbiAgICB0b2dnbGVCdXR0b24uY2xhc3NMaXN0LmFkZChcImJ0blwiKTtcbiAgICB0b2dnbGVCdXR0b24uY2xhc3NMaXN0LmFkZChcInRvZ2dsZS1idXR0b25cIik7XG4gICAgdG9nZ2xlQnV0dG9uLnRleHRDb250ZW50ID0gXCJjb252ZXJ0XCI7XG5cbiAgICByZXN1bHRIZWFkZXIuYXBwZW5kKHRpdGxlLHRvZ2dsZUJ1dHRvbilcbiAgICBkaXYuYXBwZW5kKHJlc3VsdEhlYWRlcilcblxuICAgIGNvbnN0IGN1cnJlbnRXZWF0aGVyID0gZGF0YS5jdXJyZW50Q29uZGl0aW9uc1xuXG4gICAgZm9yIChsZXQga2V5IGluIGN1cnJlbnRXZWF0aGVyKXtcblxuICAgICAgICBjb25zdCBpdGVtID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInBcIik7XG4gICAgICAgIGl0ZW0uY2xhc3NMaXN0LmFkZChcInJlc3VsdC1pdGVtXCIpO1xuICAgICAgICBpdGVtLnRleHRDb250ZW50ID0gYCR7a2V5fTogJHtjdXJyZW50V2VhdGhlcltrZXldfWA7XG4gICAgICAgIGlmIChrZXkgPT09IFwidGVtcFwiKXtcbiAgICAgICAgICAgIGl0ZW0udGV4dENvbnRlbnQgPSBgJHtrZXl9OiAke2N1cnJlbnRXZWF0aGVyW2tleV19wrAke2RhdGEudGVtcFVuaXRbMF19YDtcbiAgICAgICAgfVxuICAgICAgICBkaXYuYXBwZW5kKGl0ZW0pXG4gICAgfVxuXG59XG5cbmV4cG9ydCBmdW5jdGlvbiB1cGRhdGVSZXN1bHRET00oZGF0YSl7XG4gICAgY29uc3QgcmVzdWx0Q29udGFpbmVyID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIi5yZXN1bHQtY29udGFpbmVyXCIpXG4gICAgcmVzdWx0Q29udGFpbmVyLnJlbW92ZSgpXG4gICAgc2hvd1Jlc3VsdChkYXRhKVxufSJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/DOM.js\n\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _weatherAPI_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./weatherAPI.js */ \"./src/weatherAPI.js\");\n/* harmony import */ var _DOM_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./DOM.js */ \"./src/DOM.js\");\n/* harmony import */ var _tempConvertor_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./tempConvertor.js */ \"./src/tempConvertor.js\");\n\n\n\n\nlet formattedData;\n\nasync function getWeather(e){\n    e.preventDefault();\n\n    const location = e.target.location.value;\n\n    const weather = await (0,_weatherAPI_js__WEBPACK_IMPORTED_MODULE_0__.currentWeather)(location);\n    formattedData = (0,_weatherAPI_js__WEBPACK_IMPORTED_MODULE_0__.formatWeatherData)(weather.getData());\n\n    (0,_DOM_js__WEBPACK_IMPORTED_MODULE_1__.showResult)(formattedData)\n\n}\n\nfunction toggle(e){\n    \n    if(!e.target.classList.contains(\"toggle-button\")){\n        return\n    }\n\n    let convertedTemp;\n    let data = formattedData.currentConditions;\n\n    if (formattedData.tempUnit === \"Fahrenheit\"){\n        formattedData.tempUnit = \"Celsius\"\n        convertedTemp = (0,_tempConvertor_js__WEBPACK_IMPORTED_MODULE_2__.convertToCelsius)(data.temp);\n\n    }\n    else if (formattedData.tempUnit === \"Celsius\"){\n        formattedData.tempUnit = \"Fahrenheit\"\n        convertedTemp = (0,_tempConvertor_js__WEBPACK_IMPORTED_MODULE_2__.convertToFahrenheit)(data.temp);\n\n    }\n\n    data.temp = convertedTemp;\n    (0,_DOM_js__WEBPACK_IMPORTED_MODULE_1__.updateResultDOM)(formattedData)\n}\n\nconst form = document.querySelector(\"#weather-form\");\nform.addEventListener(\"submit\",getWeather)\n\nconst toggleButton = document.querySelector(\"body\")\ntoggleButton.addEventListener(\"click\",toggle)\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaW5kZXguanMiLCJtYXBwaW5ncyI6Ijs7OztBQUFvRTtBQUNiO0FBQ29COztBQUUzRTs7QUFFQTtBQUNBOztBQUVBOztBQUVBLDBCQUEwQiw4REFBYztBQUN4QyxvQkFBb0IsaUVBQWlCOztBQUVyQyxJQUFJLG1EQUFVOztBQUVkOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0Esd0JBQXdCLG1FQUFnQjs7QUFFeEM7QUFDQTtBQUNBO0FBQ0Esd0JBQXdCLHNFQUFtQjs7QUFFM0M7O0FBRUE7QUFDQSxJQUFJLHdEQUFlO0FBQ25COztBQUVBO0FBQ0E7O0FBRUE7QUFDQSIsInNvdXJjZXMiOlsid2VicGFjazovL29kaW4td2VhdGhlci1hcHAvLi9zcmMvaW5kZXguanM/Y2I4ZiJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBjdXJyZW50V2VhdGhlciwgZm9ybWF0V2VhdGhlckRhdGEgfSBmcm9tIFwiLi93ZWF0aGVyQVBJLmpzXCI7XG5pbXBvcnQgeyBzaG93UmVzdWx0LCB1cGRhdGVSZXN1bHRET00gfSBmcm9tIFwiLi9ET00uanNcIjtcbmltcG9ydCB7IGNvbnZlcnRUb0NlbHNpdXMsIGNvbnZlcnRUb0ZhaHJlbmhlaXQgfSBmcm9tIFwiLi90ZW1wQ29udmVydG9yLmpzXCI7XG5cbmxldCBmb3JtYXR0ZWREYXRhO1xuXG5hc3luYyBmdW5jdGlvbiBnZXRXZWF0aGVyKGUpe1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcblxuICAgIGNvbnN0IGxvY2F0aW9uID0gZS50YXJnZXQubG9jYXRpb24udmFsdWU7XG5cbiAgICBjb25zdCB3ZWF0aGVyID0gYXdhaXQgY3VycmVudFdlYXRoZXIobG9jYXRpb24pO1xuICAgIGZvcm1hdHRlZERhdGEgPSBmb3JtYXRXZWF0aGVyRGF0YSh3ZWF0aGVyLmdldERhdGEoKSk7XG5cbiAgICBzaG93UmVzdWx0KGZvcm1hdHRlZERhdGEpXG5cbn1cblxuZnVuY3Rpb24gdG9nZ2xlKGUpe1xuICAgIFxuICAgIGlmKCFlLnRhcmdldC5jbGFzc0xpc3QuY29udGFpbnMoXCJ0b2dnbGUtYnV0dG9uXCIpKXtcbiAgICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgbGV0IGNvbnZlcnRlZFRlbXA7XG4gICAgbGV0IGRhdGEgPSBmb3JtYXR0ZWREYXRhLmN1cnJlbnRDb25kaXRpb25zO1xuXG4gICAgaWYgKGZvcm1hdHRlZERhdGEudGVtcFVuaXQgPT09IFwiRmFocmVuaGVpdFwiKXtcbiAgICAgICAgZm9ybWF0dGVkRGF0YS50ZW1wVW5pdCA9IFwiQ2Vsc2l1c1wiXG4gICAgICAgIGNvbnZlcnRlZFRlbXAgPSBjb252ZXJ0VG9DZWxzaXVzKGRhdGEudGVtcCk7XG5cbiAgICB9XG4gICAgZWxzZSBpZiAoZm9ybWF0dGVkRGF0YS50ZW1wVW5pdCA9PT0gXCJDZWxzaXVzXCIpe1xuICAgICAgICBmb3JtYXR0ZWREYXRhLnRlbXBVbml0ID0gXCJGYWhyZW5oZWl0XCJcbiAgICAgICAgY29udmVydGVkVGVtcCA9IGNvbnZlcnRUb0ZhaHJlbmhlaXQoZGF0YS50ZW1wKTtcblxuICAgIH1cblxuICAgIGRhdGEudGVtcCA9IGNvbnZlcnRlZFRlbXA7XG4gICAgdXBkYXRlUmVzdWx0RE9NKGZvcm1hdHRlZERhdGEpXG59XG5cbmNvbnN0IGZvcm0gPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI3dlYXRoZXItZm9ybVwiKTtcbmZvcm0uYWRkRXZlbnRMaXN0ZW5lcihcInN1Ym1pdFwiLGdldFdlYXRoZXIpXG5cbmNvbnN0IHRvZ2dsZUJ1dHRvbiA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCJib2R5XCIpXG50b2dnbGVCdXR0b24uYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsdG9nZ2xlKVxuIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/index.js\n\n}");

/***/ },

/***/ "./src/tempConvertor.js"
/*!******************************!*\
  !*** ./src/tempConvertor.js ***!
  \******************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   convertToCelsius: () => (/* binding */ convertToCelsius),\n/* harmony export */   convertToFahrenheit: () => (/* binding */ convertToFahrenheit)\n/* harmony export */ });\nfunction round(number,fractionDigits=0){\n    return Number(number.toFixed(fractionDigits));\n}\n\n\nconst convertToCelsius = (temp) => {\n    return round((temp-32) * 5/9,1); \n};\n\nconst convertToFahrenheit = (temp) => {\n    return round((temp * 9/5) + 32,1);\n};\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvdGVtcENvbnZlcnRvci5qcyIsIm1hcHBpbmdzIjoiOzs7OztBQUFBO0FBQ0E7QUFDQTs7O0FBR087QUFDUDtBQUNBOztBQUVPO0FBQ1A7QUFDQSIsInNvdXJjZXMiOlsid2VicGFjazovL29kaW4td2VhdGhlci1hcHAvLi9zcmMvdGVtcENvbnZlcnRvci5qcz9jZGQyIl0sInNvdXJjZXNDb250ZW50IjpbImZ1bmN0aW9uIHJvdW5kKG51bWJlcixmcmFjdGlvbkRpZ2l0cz0wKXtcbiAgICByZXR1cm4gTnVtYmVyKG51bWJlci50b0ZpeGVkKGZyYWN0aW9uRGlnaXRzKSk7XG59XG5cblxuZXhwb3J0IGNvbnN0IGNvbnZlcnRUb0NlbHNpdXMgPSAodGVtcCkgPT4ge1xuICAgIHJldHVybiByb3VuZCgodGVtcC0zMikgKiA1LzksMSk7IFxufTtcblxuZXhwb3J0IGNvbnN0IGNvbnZlcnRUb0ZhaHJlbmhlaXQgPSAodGVtcCkgPT4ge1xuICAgIHJldHVybiByb3VuZCgodGVtcCAqIDkvNSkgKyAzMiwxKTtcbn07XG4iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/tempConvertor.js\n\n}");

/***/ },

/***/ "./src/weatherAPI.js"
/*!***************************!*\
  !*** ./src/weatherAPI.js ***!
  \***************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   currentWeather: () => (/* binding */ currentWeather),\n/* harmony export */   formatWeatherData: () => (/* binding */ formatWeatherData)\n/* harmony export */ });\n\nasync function currentWeather(location){\n\n    const endpoint = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=us&include=current&elements=datetime,temp,humidity,windspeed,conditions`\n\n    const response =  await fetch(endpoint);\n    const data = await response.json()\n\n    const getData = () => data;\n    \n    return {getData}\n\n}\n\nfunction formatWeatherData(data){\n\n    const currentConditions = data.currentConditions\n\n    return {\n        address : data.address,\n        tempUnit: \"Fahrenheit\",\n        currentConditions:{\n            weather : currentConditions.conditions,\n            temp : currentConditions.temp,\n        }\n    }\n\n}\n\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvd2VhdGhlckFQSS5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7QUFDTzs7QUFFUCw0R0FBNEcsU0FBUzs7QUFFckg7QUFDQTs7QUFFQTtBQUNBO0FBQ0EsWUFBWTs7QUFFWjs7QUFFTzs7QUFFUDs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vb2Rpbi13ZWF0aGVyLWFwcC8uL3NyYy93ZWF0aGVyQVBJLmpzP2EyZTUiXSwic291cmNlc0NvbnRlbnQiOlsiXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gY3VycmVudFdlYXRoZXIobG9jYXRpb24pe1xuXG4gICAgY29uc3QgZW5kcG9pbnQgPSBgaHR0cHM6Ly93ZWF0aGVyLnZpc3VhbGNyb3NzaW5nLmNvbS9WaXN1YWxDcm9zc2luZ1dlYlNlcnZpY2VzL3Jlc3Qvc2VydmljZXMvdGltZWxpbmUvJHtsb2NhdGlvbn0/dW5pdEdyb3VwPXVzJmluY2x1ZGU9Y3VycmVudCZlbGVtZW50cz1kYXRldGltZSx0ZW1wLGh1bWlkaXR5LHdpbmRzcGVlZCxjb25kaXRpb25zYFxuXG4gICAgY29uc3QgcmVzcG9uc2UgPSAgYXdhaXQgZmV0Y2goZW5kcG9pbnQpO1xuICAgIGNvbnN0IGRhdGEgPSBhd2FpdCByZXNwb25zZS5qc29uKClcblxuICAgIGNvbnN0IGdldERhdGEgPSAoKSA9PiBkYXRhO1xuICAgIFxuICAgIHJldHVybiB7Z2V0RGF0YX1cblxufVxuXG5leHBvcnQgZnVuY3Rpb24gZm9ybWF0V2VhdGhlckRhdGEoZGF0YSl7XG5cbiAgICBjb25zdCBjdXJyZW50Q29uZGl0aW9ucyA9IGRhdGEuY3VycmVudENvbmRpdGlvbnNcblxuICAgIHJldHVybiB7XG4gICAgICAgIGFkZHJlc3MgOiBkYXRhLmFkZHJlc3MsXG4gICAgICAgIHRlbXBVbml0OiBcIkZhaHJlbmhlaXRcIixcbiAgICAgICAgY3VycmVudENvbmRpdGlvbnM6e1xuICAgICAgICAgICAgd2VhdGhlciA6IGN1cnJlbnRDb25kaXRpb25zLmNvbmRpdGlvbnMsXG4gICAgICAgICAgICB0ZW1wIDogY3VycmVudENvbmRpdGlvbnMudGVtcCxcbiAgICAgICAgfVxuICAgIH1cblxufVxuXG4iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/weatherAPI.js\n\n}");

/***/ }

/******/ });
/************************************************************************/
/******/ // The module cache
/******/ const __webpack_module_cache__ = {};
/******/ 
/******/ // The require function
/******/ function __webpack_require__(moduleId) {
/******/ 	// Check if module is in cache
/******/ 	const cachedModule = __webpack_module_cache__[moduleId];
/******/ 	if (cachedModule !== undefined) {
/******/ 		return cachedModule.exports;
/******/ 	}
/******/ 	// Create a new module (and put it into the cache)
/******/ 	const module = __webpack_module_cache__[moduleId] = {
/******/ 		// no module.id needed
/******/ 		// no module.loaded needed
/******/ 		exports: {}
/******/ 	};
/******/ 
/******/ 	// Execute the module function
/******/ 	if (!(moduleId in __webpack_modules__)) {
/******/ 		delete __webpack_module_cache__[moduleId];
/******/ 		const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 		e.code = 'MODULE_NOT_FOUND';
/******/ 		throw e;
/******/ 	}
/******/ 	__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 
/******/ 	// Return the exports of the module
/******/ 	return module.exports;
/******/ }
/******/ 
/************************************************************************/
/******/ /* webpack/runtime/define property getters */
/******/ // define getter/value functions for harmony exports
/******/ __webpack_require__.d = (exports, definition) => {
/******/ 	for(var key in definition) {
/******/ 		if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 			Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 		}
/******/ 	}
/******/ };
/******/ 
/******/ /* webpack/runtime/hasOwnProperty shorthand */
/******/ __webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 
/******/ /* webpack/runtime/make namespace object */
/******/ // define __esModule on exports
/******/ __webpack_require__.r = (exports) => {
/******/ 	Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ };
/******/ 
/************************************************************************/
/******/ 
/******/ // startup
/******/ // Load entry module and return exports
/******/ // This entry module can't be inlined because the eval-source-map devtool is used.
/******/ let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 

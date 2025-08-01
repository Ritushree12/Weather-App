function fetchWeather() {
  var city = document.getElementById("city").value;
  const API_KEY = "2a4748a5bb104340ae8184650250108";

  if (!city) {
    alert("Please enter a city name.");
    return;
  }

  fetch(`https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`)
    .then((response) => response.json())
    .then((data) => {
      console.log(data);
      document.getElementById(
        "result"
      ).innerHTML = `<div class="flex flex-col items-center justify-center>
        <h3 class="mb-5 text-3xl text-purple-700 text-shadow-gray-700">${data.location.name}, ${data.location.country}</h3>
        <p class="mb-5 italic">Temperature: ${data.current.temp_c}°C</p>
        <p class="mb-5">Condition: ${data.current.condition.text}</p>
        <img src="${data.current.condition.icon}" /></div>
      `;
    })
    .catch((error) => {
      console.error("Error:", error);
      document.getElementById("result").innerHTML = `
  <div class="flex items-center justify-center">
    <p class="text-2xl text-red-600 text-shadow-gray-900 text-center">
      Could not fetch weather. Please enter the correct city name or try again later.
    </p>
  </div>
`;
    });
}
document.getElementById("city").addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    fetchWeather();
  }
});

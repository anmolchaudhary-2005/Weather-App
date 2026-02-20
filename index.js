document.querySelector("#search").addEventListener("click",()=>{
  var city=document.querySelector("#cityInput").value;
  const apiKey="0b82d22f9bda4c4083a62734262002";
  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;
  console.log(url);
  fetch(url)
  .then(response => response.json())
  .then(data => {
  var cityInput=document.querySelector(".cityInput")
    cityInput.innerHTML="City: "+data.location.name;
      document.querySelector(".Temperature").innerHTML="Temperature: "+data.current.temp_f+"F";
       document.querySelector(".humidity").innerHTML="Humidity: "+data.current.humidity + "%";;
  });
});


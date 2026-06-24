const apiKey = "5c1e558177ca1d195a2734d7ac005e27" ;

// ================================
// Elements Pakdo
// ================================

let cityInput   =  document.getElementById("cityInput");
let weatherCard =  document.getElementById("weatherCard");
let cityName    =  document.getElementById("cityName");
let country     =  document.getElementById("country");
let description =  document.getElementById("description");
let temperature =  document.getElementById("temperature");
let humidity    =  document.getElementById("humidity");
let wind        =  document.getElementById("wind");
let feelsLike   =  document.getElementById("feelsLike");
let errorDiv    =  document.getElementById("error");

// ================================
// Main Function
// ================================

async function getWeather(){ // async ka matlab hai function API se data aane ka wait kar sakta hai (await use karne ke liye).

    let city = cityInput.value.trim();

    if( city === "" ){

        errorDiv.textContent = "Please enter city name "
        weatherCard.style.display = "none";
        return;

    }

    errorDiv.textContent = "";

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric` ;

    // try means : "Ab main woh code chalane ja raha hoon jahan error aa sakta hai."

    try {

        let responce = await fetch(url); // 👉 API ko request bhejo aur jawab (response) ka wait karo.

        let data = await responce.json(); // response ko JavaScript object mein convert karta hai taake hum data use kar saken.
        
        if ( data.cod === "404" ){  // data.cod  "API ka response status batata hai (success ya error)" & 404 = error (city nahi mili)

            errorDiv.textContent = "City not Found! Please try again"
            weatherCard.style.display = "none";
            return;

        }

        cityName.textContent    = data.name ; 
        country.textContent     = data.sys.country;
        temperature.textContent = Math.round( data.main.temp ) +  "°C" 
        description.textContent = data.weather[0].description;
        humidity.textContent    = data.main.humidity + "%" ;
        wind.textContent        = Math.round(data.wind.speed * 3.6) + " km/h";
        feelsLike.textContent   = Math.round(data.main.feels_like) + "°C";
        
        weatherCard.style.display = "block";


    } catch{

        errorDiv.textContent = " Something went wrong! Check your internet. "
        weatherCard.style.display = "none"

    }

}

cityInput.addEventListener( "keypress" , function(e){

    if( e.key === "Enter" ){

        getWeather();

    }

} )



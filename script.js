const apikey = '301a2ae02e67b384de0610665eff70c2'
const inputvalue = document.getElementById('inputvalue')
const search = document.getElementById('search')
const cityname = document.getElementById('cityname')
const weatherIcon = document.getElementById('weatherIcon')
const temp = document.getElementById('temp')
const description = document.getElementById('description')
const details = document.getElementById('details')
const wind = document.getElementById('wind')
const humid = document.getElementById('humid')
const pressure = document.getElementById('pressure')
search.addEventListener('click', (e) => {
    e.preventDefault();

    const fetchWeather = async () => {
        const city = inputValue.value;
        const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`);
        const data = await res.json();
        if (data.cod == 400) {
            cityname.textContent = 'city not Found';
            details.style.display = 'none';
            weatherIcon.style.display = 'none';
            temp.style.display = 'none';
            description.style.display = 'none';
        }

        console.log(data);
        wind.textContent = data.wind.speed + 'km/hr';
        humid.textContent = data.main.humidity + 'g/m3';
        pressure.textContent = data.main.pressure + 'Pa';
        temp.textContent = data.main.temp + " K";
        cityname.textContent = data.name
        description.textContent = data.weather[0].description.toLowerCase();


        const main = data.weather[0].main.toLowerCase();
        console.log(main);
        if (main.includes('rain')) {
            weatherIcon.textContent = '🌧️'
        }
        else if (main.includes('clear')) {
            weatherIcon.textContent = 'clear'

        }
        else if (main.includes('snow')) {
            weatherIcon.textContent = '🌨️'

        }
        else if (main.includs('cloud')) {
            weatherIcon.textContent = '☁️'
        }
        else {
            weatherIcon.textContent = 'No World '
        }
        fetchWeather()
    }
})
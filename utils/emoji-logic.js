export function filterWeather(weather, incident){ 
    const isNight = incident === 'Night' || incident === 'night'

        if(weather.includes('Ribut')){
            return isNight? 'utils/img/thunder-cloud-night.svg' :'utils/img/thunder-cloud.svg'
        }
        if(weather.includes('Hujan')){
            return isNight? 'utils/img/night-rain.svg': 'utils/img/rain.svg'
        }
        return isNight? 'utils/img/crescent-moon.svg' :'utils/img/sun.svg'
}

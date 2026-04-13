export const icons = {
    Ribut:{
        day: 'utils/img/thunder-cloud.svg',
        night: 'utils/img/thunder-cloud-night.svg'
    },

    Hujan:{
        day:'utils/img/rain.svg',
        night:'utils/img/night-rain.svg'
    },
    Default:{
        day:'utils/img/sun.svg',
        night:'utils/img/crescent-moon.svg'
    }
}
export function displayWeatherIcon(weather, period){
    const weatherIcon = Object.keys(icons).find(icon => weather.includes(icon))

    if(weatherIcon){
        console.log(weatherIcon)
        return icons[weatherIcon][period]
    }
    return icons.Default[period]
}
export let forecasts = [];

export async function weatherAPI(){
    try{
        const response = await fetch('https://api.data.gov.my/weather/forecast')
        const data = await response.json()
            forecasts = data.map((weatherDetails)=>{
                return new Weather(weatherDetails)
            })
        console.log(forecasts)
        return data
    }
    catch(error){
        console.log('Unexpected error.')
    }
}

class Weather{
    location;
    date;
    min_temp;
    max_temp;
    morning_forecast;
    afternoon_forecast;
    night_forecast;
    summary_forecast;

    constructor(weatherDetails){
        this.location = weatherDetails.location
        this.date = weatherDetails.date
        this.min_temp = weatherDetails.min_temp
        this.max_temp = weatherDetails.max_temp
        this.morning_forecast = weatherDetails.morning_forecast
        this.afternoon_forecast = weatherDetails.afternoon_forecast
        this.night_forecast = weatherDetails.night_forecast
        this.summary_forecast = weatherDetails.summary_forecast
    }

    byLocation(){
        return `${this.location.location_name}`
    }

    byDate(){
        return `${this.date}`
    }
    byForecast(){
        return `${this.summary_forecast}`
    }

    morningForecast(){
        return `${this.morning_forecast}`
    }

    afternoonForecast(){
        return `${this.afternoon_forecast}`
    }
    nigthForecast(){
        return `${this.night_forecast}`
    }
}
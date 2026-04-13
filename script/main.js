import { weatherAPI, forecasts } from '../api/weather.js'
import { times } from '../data/times.js'
import { retrieveDay, retrieveCurrentDate } from '../utils/day.js'
import { filterWeather } from '../utils/emoji-logic.js'
import { displayWeatherIcon } from '../data/icons.js'
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';

async function loadData(){
    try{
        await weatherAPI()
        uiRendering()
    }
    catch(error){
        console.log('Unexpected error')
    }
}
loadData();

function uiRendering(){

    function cardToday(forecast){
        const html=`
            <div class="title">
                <div class="location-title">${forecast.byLocation()}</div>
                <div class="first-card-forecast-summary">
                    <div class="date-title">${retrieveCurrentDate(forecast.byDate())}</div>
                    <img class="first-card-icon" src=${filterWeather(forecast.byForecast())}>
                </div>
            </div>
            `
        document.querySelector('.js-grid').innerHTML = html
    }
    function cartTodaySummary(forecast){
        let html = `
            <p>TODAY FORECAST</p>
            <div class="second-card-forecast-summary"> 
        `
        times.forEach((time)=>{
            const weather = forecast[time.key]()

            html+= `
                <div class="inner-second-card">
                    <div class="hour-display">${time.hourly}</div>
                    <img class="inner-second-card-icon" src="${displayWeatherIcon(weather, time.period)}">            
                </div>
            `
        })
        html += `</div>`;
        document.querySelector('.js-summary-grid').innerHTML = html
    }
    function cardForecast(forecastUI){
        const html = forecastUI.map((forecast)=>{
            return `
            <div class="third-card-forecast-summary">
                <div class="day-display">${retrieveDay(forecast.byDate())}</div>
                <img class="inner-third-card-icon" src=${filterWeather(forecast.byForecast())}>
            </div>
            `
        }).slice(0,7).reverse().join('')

        document.querySelector('.js-summary-content').innerHTML = html
    }

    const savedSearch = JSON.parse(localStorage.getItem('savedData'))
    if(savedSearch){
        filteredByState(savedSearch)
    }

    const button = document.querySelector('.js-search-btn')
    const input = document.querySelector('.js-search-input')

    button.addEventListener('click',()=>{
        keyFunc()
    })

    input.addEventListener('keydown',(event)=>{
        if(event.key==="Enter"){
            keyFunc()
        }
    })

    function keyFunc(){
        const keyword = input.value
        
        savedStorage(keyword)
        filteredByState(keyword)
    }
    function filteredByState(keyword){
        keyword= keyword.split(' ').map((word)=>{
            return word[0].toUpperCase() + word.slice(1)
        }).join(' ')

        const dateToday = dayjs().format('YYYY-MM-DD')

        const state = forecasts.find((forecast)=>{
            return forecast.byLocation() === keyword && forecast.byDate() === dateToday
        })
        
        if(!state){
            document.querySelector('.js-grid').innerHTML = ''
            document.querySelector('.js-summary-grid').innerHTML = ''
            document.querySelector('.js-summary-content').innerHTML = ''
            return
        }

        const nextForecast = forecasts.filter((forecast)=>{
            return forecast.byLocation() === keyword
        })
        cardToday(state)
        cartTodaySummary(state)
        cardForecast(nextForecast)
        console.log(keyword)
    }
    function savedStorage(keyword){
        localStorage.setItem('savedData', JSON.stringify(keyword))
    }
}
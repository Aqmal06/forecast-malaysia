import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';

export function retrieveDay(date){
    const today = dayjs().format('YYYY-MM-DD')
    if(date === today){
        return 'Today'
    }
    return dayjs(date).format('dddd')
}

export function retrieveCurrentDate(date){
    return dayjs(date).format('dddd, MMM D, YYYY')
}
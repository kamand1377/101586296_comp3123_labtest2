# Weather Now – COMP3123 Lab Test 2

**Student:** Kamand Rostami
**Student ID:** 101586296

A React weather app that shows the current weather for any city, with a theme that changes based on the conditions.

**Live app:** https://101586296-comp3123-labtest2.vercel.app/

## API Used
OpenWeatherMap Current Weather API (`/data/2.5/weather`), with metric units.

## Features
- Loads Toronto weather on start
- Search any city
- Weather icons from OpenWeatherMap
- Background changes with weather and day/night
- Shows temperature, feels like, min/max, humidity, pressure, wind, visibility, cloudiness, sunrise, and sunset
- Error message for invalid cities

## Tech
React (Vite), Axios, RxJS (Subject, switchMap, catchError), useState, useEffect, props

## Setup
```bash
npm install
```
Create a `.env` file in the root:
```
VITE_WEATHER_API_KEY=your_api_key
```
Then run:
```bash
npm run dev
```

## Screenshots

**Home page (Toronto)**
![Home](screenshots/home.png)

**Search result**
![Search](screenshots/search.png)

**Invalid city error**
![Error](screenshots/error.png)

**Postman API response**
![Postman](screenshots/postman.png)

**Live app on Vercel**
![Live](screenshots/live.png)

## Notes
- Temperatures are in Celsius.
- Times show the searched city's local time.
- The API key is stored in a `.env` file locally and as an environment variable on Vercel.










const apikey="0ed365d87e16886fbddf36acf63be87d";
const url="https://api.openweathermap.org/data/2.5/weather?units=metric&q=" /**nzid name of city in q=.. apres nzid apikey */
const inputdiv = document.querySelector('.search input')
const btn = document.querySelector('.search button')
const form = document.querySelector('.search-form')
const image =document.querySelector('.imageicon')
 

async function checkweather(city) { /**function غير متزامنة  */
    
const response= await fetch(url +city + `&appid=${apikey}`)   /**درت await  باه حتى قيمة ريسبىنس تكون واجدة عاد نروح للسطر لي بعده */
var data = await response.json();  /**data from string to object */

console.log(data);  /**imprimer data */


/**modification donne in page html using innehtml pour تغيير المحتوى */

document.querySelector('.city').innerHTML=data.name
document.querySelector('.temp').innerHTML=Math.round(data.main.temp)  + "°c";
document.querySelector('.humidity').innerHTML=data.main.humidity +"%";
document.querySelector('.wind').innerHTML=data.wind.speed +" Km/h";

/**modification weather image */

if(data.weather[0].main =="Clear"){
 image.src="weather-app-img/clear.png";
}
else if(data.weather[0].main =="Clouds"){
    image.src="weather-app-img/clouds.png";
}
else if(data.weather[0].main =="Rain"){
    image.src="weather-app-img/rain.png";
}
else if(data.weather[0].main =="Drizzle"){
    image.src="weather-app-img/drizzle.png";
}
else if(data.weather[0].main =="Mist"){
    image.src="weather-app-img/mist.png";
}



}






/**when i click in search button */
btn.addEventListener("click" , (e)=>{
        e.preventDefault();
    var city = inputdiv.value;
    console.log(city)
    checkweather(city);

})





































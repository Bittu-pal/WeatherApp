import { useState } from 'react';
import './App.css';

function App() {

 let [city,setcity]=useState("");
 let[wDeatils,setDeatils]=useState();
 let [loading,setloading]=useState(false);

 let getData=(event)=>{
  setcity("");
  setloading(true);
  fetch( `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=b2534fb797fd134eb83ed0dbb3b682b8`)

  .then((res)=>res.json())
  .then((finalres)=>{
    // console.log(finalres.weather[0].icon);
    console.log(finalres.cod);
    if(finalres.cod=="404"){
      setDeatils(undefined);

    }
    else {
      setDeatils(finalres);

    }
    setloading(false);
    
  })

  event.preventDefault();

 }




  return (
    <div className='container'>
      
   <div className='formcontainer'>
    <h1>Simple Weathre App</h1>
    <form  onSubmit={getData}> <input type='text' value={city}  onChange={(event)=>setcity(event.target.value)} placeholder='City Name'/>  <button>Search</button></form>

    <div className='weatherbox'>
     <img className={`loadingimg ${loading ? "showloading" : ""}`} alt='loading' src='https://media.tenor.com/WX_LDjYUrMsAAAAm/loading.webp'></img>
         
       { wDeatils!==undefined?
       <>
      <h3>{wDeatils.name}     <span>  {wDeatils.sys.country}</span></h3>
      <h2>{wDeatils.main.temp}°C</h2>
      <img src={`https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKIJOpgWAsW11xdr5rR089dcd-aznwYKw0-dqzzUz0VA&s${wDeatils.weather[0].icon}.png`}></img>
      <h4><span>Wind speed=</span >     {wDeatils.wind.speed}km/hr</h4>
      <h4><span>humidity=</span >     {wDeatils.main.humidity}</h4>
      <p>{wDeatils.weather[0].description}</p>
       </>
       :
       "No City Found"

       }

    </div>


   </div>



    </div>
  );
}

export default App;

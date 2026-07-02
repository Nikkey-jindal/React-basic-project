import { useState } from "react";
import Allcards from "./assets/component/Project1"
import {data} from "./assets/utilities/data"
function App() {
  const [val,setval]=useState('');
  const[filterdata,setfilterdata]=useState(data);
  function handler(){
   let res=data.filter((item)=>{ return item.title.toLowerCase().includes(val.toLowerCase())});
   setfilterdata(res);
  }
  return (
    <div>
  <div>
    <h1>Raste ka maal saste mai</h1>
  </div>
  <div> 
 <input type='text' placeholder='hello customers' onChange={(e)=>{setval(e.target.value)}}></input>
 <button onClick={handler}>Search</button>
  </div>
  <div>
  <Allcards data={filterdata}/>
  </div>
  </div>
  )
}
export default App

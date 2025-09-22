import { useState } from 'react'
import './App.css'

function App() {
const[message,setMessage]=useState("click a button")
const hiievent=() => {setMessage("hii button clicked")}
const byeevent=() =>{setMessage("bye button clicked")}
  return(
     <>
    <div>
        <h1>button click event</h1>
        <h3>{message}</h3>
        <button onClick={hiievent}>sayhii</button>
        <button onClick={byeevent}>bye</button>
        </div>
        </>
  )
    
  
}

export default App

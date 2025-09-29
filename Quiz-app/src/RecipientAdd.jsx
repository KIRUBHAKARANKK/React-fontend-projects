import React from 'react'
import {useState} from 'react';
import ReciepientView from './ReciepientView'
const RecipientAdd = () => {
    const [input,setInput]=useState("")
    const [output,setOutput]=useState([])
    function addPeople(){
        if(input){
            setOutput((prevState)=>[...prevState,input]);
            setInput("");
        }
    }
  return (
   <>
    <div>
        <h1>add recipient</h1>
        <input type="text" value={input} onChange={((e)=>setInput(e.target.value))}/>
        <button onClick={addPeople}>add</button>
    </div>
    <ReciepientView output={output}/>
    </>
  )
}

export default RecipientAdd
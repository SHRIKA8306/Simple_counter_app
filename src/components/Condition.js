import React,{useState} from 'react'

function Condition() {
    const[num,setNum]=useState(0);
  return (
    <div>
        <h1>Count:{num}</h1>
        <h2>{num%2===0?'Even number':'Odd number'}</h2>
      <button onClick={()=>setNum(num+1)}>Increment</button>
      <button onClick={()=>{if(num>0)setNum(num-1)}}>Decrement</button>
    </div>
  )
}

export default Condition

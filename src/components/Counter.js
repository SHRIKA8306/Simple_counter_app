import React,{useState} from 'react'

function Counter() {
    // Syntax for state 
    const[count,setCount ]=useState(0);
    // Increment function 
    // const increment=()=>{
    //      setCount(count+1);
    // }
    // const decrement=()=>{
    //     if(count>0)
    //       setCount(count-1);
    // }
  return (

    <div style={{display:'flex'}}>
     {/* <h1>Count:{count}</h1>  
      <button onClick={increment}>Increment</button> 
      <button onClick={decrement}>Decrement</button>  */}
  <button onClick={()=>setCount(count+1)} style={{borderRadius:'10px',padding:'5px'}}>+</button>&nbsp;
    <form>
       <center><input style={{width:'30px'}} type='number' value={count}/></center>
      </form>&nbsp;
   <button onClick={()=> {if(count>0) setCount(count-1)}} style={{borderRadius:'10px',padding:'5px'}}>-</button>
     </div>
  )
}

export default Counter

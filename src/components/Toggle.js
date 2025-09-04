import React, { useState } from 'react'

function Toggle() {
    const[isDark,setDark]=useState(false);
  return (
    <div style={{
        backgroundColor:isDark?'#222':'#fff',
        color:isDark?'#fff':'#222',
         height:'100vh', //vh-view port height
         textAlign:'center',
         paddingTop:50
    }}>
        {/* <h3> Dark Theme | White Theme </h3> */}
        <h3>{isDark?'Dark Theme':'Ligth Theme'}</h3>
     <button onClick={()=>setDark(!isDark)}>Toggle Theme</button> 
    </div>
  )
}
export default Toggle

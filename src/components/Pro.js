import React,{useState} from 'react'
import myImage from '../images/img1.png'
function Pro() {
    const[count,setCount ]=useState(0);
  return (
    <div class='container'>
        <div class='row' style={{backgroundColor:'#dec0ecff',borderRadius:'10px',margin:'100px'}}>
            <div class='col-4' style={{borderRadius:'10px',textAlign:'center'}}>
                <div style={{margin:'15px'}}>
               <img src={myImage} alt='img' height='350px' width='350px'style={{margin:'20px'}}/>
               <div class='container' style={{backgroundColor:'white',borderRadius:'5px',padding:'5px',margin:'6px'}}>
                <div class='container'>
                <div style={{display:'flex',padding:'2px',textAlign:'center'}}>
                 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                 <button onClick={()=>setCount(count+1)} style={{borderRadius:'6px',padding:'6px 12px'}}>+</button>&nbsp;&nbsp;&nbsp;
    <form>
      &nbsp;&nbsp; <input style={{width:'45px',textAlign:'center',padding:'5px',borderRadius:'6px'}} type='number' value={count}/>
      </form>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
   <button onClick={()=> {if(count>0) setCount(count-1)}} style={{borderRadius:'6px',padding:'6px 12px'}}>-</button>
     </div></div></div>
            </div></div>
            <div class='col-8'>
                <div style={{margin:'50px'}}>
                <br/>  <br/>
                <h3 >CADBURY DAIRY MILK Fruit & Nut Milk Chocolate Candy Bar</h3>
                <br/>
                <h6><span><h2>₹100.00</h2></span>₹192.31 per g(₹192.31 /100 g)</h6>
                <h6>100% Original Products 
                  Pay on delivery might be available</h6>
                <h6>₹100 delivery 16 - 18 August. </h6>
                <h6> Order within 14 hrs 24 mins.</h6>
                  </div>
                  <div style={{margin:'50px'}}>
                    <br/>  
                <button style={{padding:'5px',backgroundColor:'#e5f273ff',borderRadius:'5px',borderColor:'#e5f273ff'}} >Add to cart</button>&nbsp;&nbsp;&nbsp;
                <button style={{padding:'5px',backgroundColor:'#e5f273ff',borderRadius:'5px',borderColor:'#e5f273ff'}}>Buy now</button></div>
            </div>
        </div>
      </div>
    
  )
}

export default Pro

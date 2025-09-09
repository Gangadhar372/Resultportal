import axios from "axios"
import { useState } from "react"

const Hal = () => {
    let[opt,setOpt]=useState("")
    let[val,setVal]=useState("")
    let[data,setData]=useState("")
    let fun=(e)=>setOpt(e.target.value)
    let fun1=(e)=>setVal(e.target.value)
    let gethal=()=>{
        axios.get(`http://localhost:5000/hal/${opt}/${val}`).then((res)=>{
            setData(res.data)
        })
    }
   
  return (
    <div className="hal-container">
        <div className="hal-form-group">
            <input type="radio" name="opt" value="phno" onChange={fun}/>Phone Number
            <input type="radio" name="opt" value="email" onChange={fun}/>E-mail
        </div>
        <input type="text"  placeholder="Enter Phno/E-mail" onChange={fun1}/>
        <button onClick={gethal}>Get Hal</button>
        {data!==""&& data.length==0 && <div>Check details</div>}
        {data!==""&& data.length > 0 && <div className="hcard">

        <img src={`http://localhost:5000/pic/${data[0].photo}`}/>
        <p>HALL NO:{data[0]._id}</p>
        <p>Name:{data[0].name}</p>
        </div>}
         
    </div>
  )
}

export default Hal
import { useContext, useEffect, useState } from "react"
import Ct from "./Ct"
import { useNavigate } from "react-router-dom"
import axios from 'axios'

const Edit = () => {
    let obj=useContext(Ct)
    let navigate=useNavigate()
    useEffect(()=>{
        if(obj.store.token=="")
        {
            navigate("/login")
        }

    },[])
    
    let [data,setData]=useState({"dob":"",...obj.store.std})

    let fun=(e)=>{
        setData({...data,[e.target.name]:e.target.value})
    }
    let upd=()=>{
        axios.put("http://localhost:5000/upd",data,{"headers":{"Authorization":obj.store.token}}).then((res)=>{
            navigate("/disp")
        })
    }
  return (
    <div className="fcon">
        <div className="form">
            <input type="text" value={data._id} readOnly/>
            <input type="text" placeholder="Enter Name" value={data.name} name="name" onChange={fun}/>
            <input type="text" placeholder="Enter E-mail" value={data.email} name="email" onChange={fun}/>
            <input type="text" placeholder="Enter Phno" value={data.phno} name="phno" onChange={fun}/>
            <input type="date" value={data.dob.slice(0,10)} name="dob" onChange={fun}/>
            <div>
                <input type="radio" value="male" onChange={fun} name="gen" checked={data.gen=="male"}/>Male
                <input type="radio" value="female" onChange={fun} name="gen" checked={data.gen=="female"}/>Female
            </div>
            <input type="text" placeholder="Enter tel" value={data.tel} name="tel" onChange={fun}/>
            <input type="text" placeholder="Enter hin" value={data.hin} name="hin" onChange={fun}/>
            <input type="text" placeholder="Enter eng" value={data.eng} name="eng" onChange={fun}/>
            <input type="text" placeholder="Enter ms" value={data.ms} name="ms" onChange={fun}/>
            <input type="text" placeholder="Enter sci" value={data.sci} name="sci" onChange={fun}/>
            <input type="text" placeholder="Enter soc" value={data.soc} name="soc" onChange={fun}/>
            <button onClick={upd}>Update</button>

        </div>

    </div>
  )
}

export default Edit
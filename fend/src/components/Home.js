import { useState } from "react"
import axios from 'axios'
const Home = () => {
  let [hno,setHno]=useState("")
  let [data,setData]=useState({})
  let fun=(e)=>{
    setHno(e.target.value)
  }
  let getres=()=>{
    axios.get(`http://localhost:5000/res/${hno}`).then((res)=>{
      setData(res.data)
      setHno("")
    })
  }
  return (
    <div className="home">
      {!data&&<div className="err">CHECK HNO</div>}
      <div className="input">
      <input type="text" placeholder="Enter H.NO" onChange={fun} value={hno}/>
      <button onClick={getres}>GetResults</button>
      </div>
      <div className="table">
      {data&&"_id" in data && <table>
        <tr><th>H.NO</th><td>{data._id}</td></tr>
        <tr><th>Photo</th><td><img src={`http://localhost:5000/pic/${data.photo}`} alt="img not supported"/></td></tr>
        <tr><th>Name</th><td>{data.name}</td></tr>
        <tr><th>DOB</th><td>{data.dob.slice(0,10)}</td></tr>
        <tr><th>Phno</th><td>{data.phno}</td></tr>
        <tr><th>E- mail</th><td>{data.email}</td></tr>
        <tr><th>Telugu</th><td>{data.tel}</td></tr>
        <tr><th>Hindi</th><td>{data.hin}</td></tr>
        <tr><th>English</th><td>{data.eng}</td></tr>
        <tr><th>Maths</th><td>{data.ms}</td></tr>
        <tr><th>Science</th><td>{data.sci}</td></tr>
        <tr><th>Social</th><td>{data.soc}</td></tr>
        <tr><th>Total</th><td>{data.tel+data.hin+data.eng+data.ms+data.sci+data.soc}</td></tr>
        </table>}
        </div>
    </div>
  )
}

export default Home
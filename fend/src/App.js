import { BrowserRouter, Route, Routes } from "react-router-dom"
import Nav from "./components/Nav"
import Home from "./components/Home"
import Login from "./components/Login"
import Disp from "./components/Disp"
import Reg from "./components/Reg"
import './App.css'
import Logout from "./components/Logout"
import Hal from "./components/Hal"
import { useState } from "react"
import Ct from "./components/Ct"
import Edit from "./components/Edit"

const App = () => {
  let[store,setStore]=useState({"token":"","name":""})
  let updstore=(obj)=>{
    setStore({...store,...obj})
  }
  let obj={"store":store,"updstore":updstore}
  return (
    <BrowserRouter>
    <Ct.Provider value={obj}>
    <Nav/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/logout' element={<Logout/>}/>
      <Route path='/disp' element={<Disp/>}/>
      <Route path='/reg' element={<Reg/>}/>
      <Route path="/edit" element={<Edit/>}/>
      <Route path='/hal' element={<Hal/>}/>
    </Routes>
    </Ct.Provider>
    </BrowserRouter>
  )
}

export default App
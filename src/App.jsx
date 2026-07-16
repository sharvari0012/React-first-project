import { useState } from 'react'

import './App.css'

import Navigation from './Components/Navigation'
import{ Routes, Route} from 'react-router-dom'
import Home from './Components/Home'
import AboutUs from './Components/Aboutus'
import Register from './Components/Register'
import Login from './Components/Login'
import StudentData from './Components/StudentData'



function App() {
 

  return (
    <>
        
        <Navigation/>
        <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/AboutUs' element={<AboutUs/>}/>
        <Route path='/Register' element={<Register/>}/>
        <Route path='/Login' element={<Login/>}/>
        <Route path='/StudentData' element={<StudentData/>}/>
        </Routes>
     

    </>
  )
}

export default App

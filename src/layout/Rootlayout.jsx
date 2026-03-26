import React from 'react'
import Navbar from '../comonents/Navbar'
import { Outlet } from 'react-router-dom'
import Footer from '../pages/Footer'

const Rootlayout = () => {
  return (
    <div>
        <Navbar/>
        <Outlet/>
    </div>
  )
}

export default Rootlayout
import React from 'react'
import Home from '../Home/Home'
import { Outlet } from 'react-router-dom'
import NavBar from '../NavBar/NavBar'
import Hero from '../Hero/Hero'
export default function MasterLayout() {
  
  return (
    <>
      {/* <NavBar/> */}
      {/* <Hero/> */}
      <Outlet />
    </>
  )
}

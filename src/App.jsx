import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import UserData from './components/UserData'
import ShowData from './components/ShowData'
import Location from './components/Location'

function App() {

  return (
    <div>
      <Routes>
        <Route path="/" element={<UserData/>}/>
        <Route path='/location' element={<Location/>}/>
        <Route path='/show' element={<ShowData/>}/>
      </Routes>
    </div>
  )
}

export default App

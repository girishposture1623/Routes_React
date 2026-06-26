import React, { useState } from 'react'
import Navbar from './components/Navbar'

const App = () => {
  const [them, setThem] = useState('light')
  return (
    <div>
      <h1>theme is {them}</h1>
      <Navbar them={them} setThem={setThem}/>
    </div>
  )
}

export default App

import { useState } from 'react'
import profilepic from'./assets/profilepic.jpeg'
import './App.css'
import { useNavigate } from 'react-router-dom'



function App() {
  const [view, setview] = useState(0)
  const navigate = useNavigate()
  return(
    <div className='Title'>
      <img src={profilepic} alt='Chebosis Lynn Kuboi' className='profile-pic'/>
      <title>Chebosis Lynn Kuboi's Portfolio</title>
      <h1 className='welcome'>Welcome to My Portfolio</h1>
      <p className='description'>Hello my name is Chebosis Lynn Kuboi, and I'm a software developer.</p>
      <button className='more-info' onClick={() => 
        {setview(view + 1)
navigate('/portfolio')
        }}>More about me</button>
    </div>
  )

  }


export default App

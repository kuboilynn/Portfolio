import { useState } from 'react'
import profilepic from'./assets/profilepic.jpeg'
import dashboardOne from './assets/✨ Rhodolite Data Dashboard ✨.jfif'
import dashboardTwo from './assets/1063905111969909326.jfif'
import dashboardThree from './assets/951315121300793855.jfif'
import webDesign from './assets/Web design development and coding concept.jfif'
import './App.css'
import { useNavigate } from 'react-router-dom'



function App() {
  const [view, setview] = useState(0)
  const navigate = useNavigate()
  return(
    <div className='Title'>
      <div className="profile-collage" aria-label="Chebosis Lynn Kuboi and her digital work">
        <img src={dashboardOne} alt="" className="collage-image collage-image--dashboard" />
        <img src={webDesign} alt="" className="collage-image collage-image--web" />
        <img src={dashboardTwo} alt="" className="collage-image collage-image--code" />
        <img src={dashboardThree} alt="" className="collage-image collage-image--data" />
        <div className="profile-frame">
          <img src={profilepic} alt='Chebosis Lynn Kuboi' className='profile-pic'/>
        </div>
      </div>
      <div className="intro-copy">
        <title>Chebosis Lynn Kuboi's Portfolio</title>
        <p className="intro-eyebrow">Software developer · UI/UX enthusiast</p>
        <h2 className='welcome'>Greetings and welcome to my portfolio!</h2>
        <p className='description'>Hello my name is Chebosis Lynn Kuboi, and I'm a software developer. I specialize in creating modern, responsive web applications with a focus on user experience and performance.</p>
        <button className='more-info' onClick={() => 
          {setview(view + 1)
  navigate('/portfolio')
          }}>More about me</button>
      </div>
    </div>
  )

  }


export default App

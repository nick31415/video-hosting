import { useState } from 'react'
import { VIDEOS } from './videos'
import viteLogo from './assets/vite.svg'
import Video from './Video/Video'
import './App.css'

function App() {
  

  return (
    <>
      
      <div className='video-container'>
        {/* <Video title = "Видео 2" chanellName = "Bratufku" img= {reactLogo} /> */}
        {
        VIDEOS.map((video)=>(
          <Video 
          key = {video.id}
          title = {video.title} 
          chanellName = {video.chanellName} 
          img= {video.img} />
        ))
        }
        
        
      </div>
      
      
   </>
  )
}

export default App

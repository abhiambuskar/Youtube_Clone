import React from 'react'
import ButtonList from './ButtonList'
import VideoConatiner from './VideoConatiner'

const Maincontainer = () => {
  return (
    <div className='w-10/12' >
      <div className=' flex items-center '>
        <ButtonList/>
      </div>
      
      <VideoConatiner/>
    </div>
  )
}

export default Maincontainer

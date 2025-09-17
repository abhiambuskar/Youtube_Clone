import React, { useEffect, useState } from 'react'
import { YOUTUBE_VIDEO_URL } from '../utils/constants';
import VideoCard from './VideoCard';
import { Link } from 'react-router-dom';

const VideoConatiner = () => {

  const [videos, setvideos] = useState([]);


  useEffect(() => {
    getvideos();
  }, [])

  const getvideos =  async () =>{
    const data = await fetch(YOUTUBE_VIDEO_URL)
    const json = await data.json()

    // console.log(json.items)
    setvideos(json.items)
  
  }

  return (
    <div className='flex flex-wrap'>
      {videos.length > 0 && videos.map((videoitem) => (

        <Link to={"/watch?v="+videoitem.id} key={videoitem.id}><VideoCard  info={videoitem}/></Link>
      ))}



    </div>
  )
}

export default VideoConatiner

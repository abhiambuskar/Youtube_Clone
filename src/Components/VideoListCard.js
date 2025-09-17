import React from 'react'

const VideoListCard = ({info}) => {
     //console.log(info)
    const {snippet} = info;
    // console.log(snippet)
    const {channelTitle, title, thumbnails} = snippet
    

  return (
    <div className='m-3 p-3 flex shadow-md rounded-lg w-9/12 bg-gray-100 hover:bg-gray-300'>
        <img className='rounded-lg m-2' src={thumbnails.medium.url} alt="thumbnail" />
        <ul>
            <li className='font-bold '>{title}</li>
            <li className='text-sm ' >{channelTitle}

            </li>
           
        </ul>
      
    </div>
  )
}

export default VideoListCard

import React from 'react'

const VideoCard = ({info}) => {
     //console.log(info)
    const {snippet, statistics} = info;
    // console.log(snippet)
    const {channelTitle, title, thumbnails} = snippet
    function formatNumber(num) {
        if (Math.abs(num) >= 1.0e+9) {
            return (num / 1.0e+9).toFixed(1) + "B"; // Billion
        } else if (Math.abs(num) >= 1.0e+6) {
            return (num / 1.0e+6).toFixed(1) + "M"; // Million
        } else if (Math.abs(num) >= 1.0e+3) {
            return (num / 1.0e+3).toFixed(1) + "K"; // Thousand
        } else {
            return num.toString();
        }
        }

  return (
    <div className='m-1 p-3 shadow-md rounded-lg w-[340px] bg-gray-100 hover:bg-gray-300'>
        <img className='rounded-lg' src={thumbnails.medium.url} alt="thumbnail" />
        <ul>
            <li className='font-bold '>{title}</li>
            <li className='text-sm ' >{channelTitle}</li>
            <li className='text-sm'>{formatNumber(statistics.viewCount)} Views</li>
        </ul>
      
    </div>
  )
}

export default VideoCard

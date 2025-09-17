import React from 'react'

const RecommendCard = ({recommendinfo}) => {

    console.log(recommendinfo)
    const {snippet, statistics} = recommendinfo;
    console.log(snippet)
    const {channelTitle, title, thumbnails} = snippet

    function formatNumber(num) {
          if (num === undefined || num === null) {
            return "0"; // or return "N/A" or any default value
          }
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
    <div className='m-2 shadow-md rounded-lg bg-gray-100 flex hover:bg-gray-300'>
        <div>
          <img className='rounded-lg w-72 h-28 p-2' src={thumbnails.default.url} alt="thumbnail" />
        </div>
        <ul className='p-2'>
            <li className='font-bold text-sm'>{(title).slice(0, 42)}...</li>
            <li className='text-sm ' >{channelTitle}</li>
            <li className='text-sm'>{formatNumber(statistics.viewCount)} Views</li>
        </ul>
      
    </div>

  )
}

export default RecommendCard

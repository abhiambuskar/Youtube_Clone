import React, { useEffect } from 'react'
import useFeed from '../utils/useFeed'
import Shimmer from './Shimmer'
import RecommendCard from './RecommendCard'
import { Link } from 'react-router-dom'
import VideoListCard from './VideoListCard'

const RecommendFeed = ({id}) => {
    console.log("Id is " + id)
    const feedinfo = useFeed()
    if(feedinfo.length < 0 ){
        return <Shimmer/>
    }

    console.log(feedinfo)

  return (
    <div className='w-96 h-60 m-2 mt-5 rounded-lg '>
      {feedinfo.length > 0 && feedinfo.map((feed) =>(
        <Link to={"/video?v=" + feed.id} >
          <VideoListCard info={feed}/>
        </Link>
      )) }
    </div>
  )
}

export default RecommendFeed

import React, { useEffect, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import useVideoList from '../utils/useVideoList';
import { YOUTUBE_API_KEY, YOUTUBE_SEARCH_URL_FEED } from '../utils/constants';
import VideoCard from './VideoCard';
import VideoListCard from './VideoListCard';

const VideoList = () => {
    

    //const [searchParam] = useSearchParams();
    //let {query} = useParams()
    //searchParam.get("v")
    // console.log(query)
    // const list = useVideoList(query)
    // console.log(list)


    const [searchParams] = useSearchParams();
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(false);
    


    useEffect(() => {
        const query = searchParams.get('q');
        if (query) {
            fetchSearchResults(query);
        }
    }, [searchParams]);
    
       const searchYouTubeVideos = async (query) => {
              const params = new URLSearchParams({
                  part: 'snippet',
                  maxResults: 25,
                  q: query,
                  type: 'video',
                  key: YOUTUBE_API_KEY
              });
    
              try {
                  const response = await fetch(`${YOUTUBE_SEARCH_URL_FEED}?${params}`);
                  const data = await response.json();
                  console.log("search is " + query);
                  console.log(data.items);
                  
                  // Store the results in state
                 
                  return data.items;
              } catch (error) {
                  console.error('Error fetching YouTube videos:', error);
                  
                  return [];
              }
          };


    const fetchSearchResults = async (query) => {
        setLoading(true);
        // Your search API call here
        const results = await searchYouTubeVideos(query);
        setVideos(results);
        setLoading(false);
    };
  return (
     <div>
            {loading ? (
                <div>Loading...</div>
            ) : (
                <div>
                    {videos.length > 0 && videos.map((video) => (
                        <Link to={"/video?v="+video.id.videoId} key={video.id.videoId}><VideoListCard info={video}/></Link> 
                    
                    ))}
                </div>
            )}
        </div>
  )
}

export default VideoList

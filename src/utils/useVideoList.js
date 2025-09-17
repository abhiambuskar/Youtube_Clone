import { useEffect, useState } from "react"
import { YOUTUBE_API_KEY, YOUTUBE_SEARCH_URL_FEED } from "./constants";

const useVideoList = (query) =>{

  const [videoList, setvideoList] = useState([]);


    useEffect(() => {
        getVideoList();
    }, [])
     

    const getVideoList =  async (query) =>{



        const params = new URLSearchParams({
            part: 'snippet',
            maxResults: 25, // Number of videos to fetch
            q: query, // Search query
            type: 'video',
            key: YOUTUBE_API_KEY
        });

        try {
            const response = await fetch(`${YOUTUBE_SEARCH_URL_FEED}?${params}`);
            const data = await response.json();
            console.log(data)
            setvideoList(data)
        } catch (error) {
            console.error('Error fetching YouTube videos:', error);
            return [];
        }
        
    }
    return videoList
}

export default useVideoList
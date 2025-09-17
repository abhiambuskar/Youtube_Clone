import { useEffect, useState } from "react"
import { YOUTUBE_FEED_URL } from "./constants";

const useFeed = (resid) =>{

  const [feed, setfeed] = useState([]);


    useEffect(() => {
        getfeed();
    }, [])
     

    const getfeed =  async () =>{

        const data = await fetch(YOUTUBE_FEED_URL)


        const json = await data.json()
        
        console.log(json)
        setfeed(json.items)
        console.log(feed)
        
    }
    return feed
}

export default useFeed
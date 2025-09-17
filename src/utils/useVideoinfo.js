import { useEffect, useState } from "react"
import { YOUTUBE_VIDEO_URL } from "./constants";
const useVideoinfo = (resid) =>{

  const [videos, setvideos] = useState([]);


    useEffect(() => {
        getvideos();
    }, [])

    const getvideos =  async () =>{
        const data = await fetch(YOUTUBE_VIDEO_URL)
        const json = await data.json()
    
        // console.log(json.items)
        
        setvideos(json.items.filter( (items) => items.id === resid))
        
      
    }
    return videos
}

export default useVideoinfo
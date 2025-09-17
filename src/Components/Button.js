import React, { useState } from 'react'
import useHandleClick from '../utils/useHandleClick';

const Button = ({name}) => {
      const [searchTerm, setSearchTerm] = useState('');
        const { searchYouTubeVideos} = useHandleClick();
    
        // Method 1: Using onClick handler
        const handleSearch = async () => {
            const results = await searchYouTubeVideos(searchTerm);
            console.log('Search completed:', results);
        };
    
        // Method 2: Direct call with any input
        const handleButtonClick = async (customQuery) => {
            const results = await searchYouTubeVideos(customQuery);
            console.log('Button search completed:', results);
        };
  return (
    
    <a href={`/list?q=${name}`}><button className='font-bold bg-gray-300 rounded-lg p-1 m-2' onClick={()=>handleSearch({name})}>{name}</button></a>
  
  )
}

export default Button

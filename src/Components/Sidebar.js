import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import useHandleClick from '../utils/useHandleClick'

const Sidebar = () => {
  const isMenuOpen = useSelector((store) => store.app.isMenuOpen)

 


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

     if(!isMenuOpen) return null
  return (
    <div className='p-2 m-2 sticky top-0 h-screen overflow-y-auto shadow-md relative flex flex-col '>
        <ul className=' text-xl'>
          <Link to={"/"}><li className='hover:font-bold'>Home</li></Link>
          <Link to={"/list?q=Shorts"}> <li className='hover:font-bold' onClick={()=> handleSearch("Shorts")}>Shorts</li></Link>
          <Link to={"/list?q=Live"}><li className='hover:font-bold'>Live</li></Link>
        </ul>

        <h1 className='font-bold pt-3 text-xl'>Subscriptions</h1>
        <ul className='p-1'>
          <Link to={"/list?q=Music"}><li className='hover:font-bold'>Music</li></Link>
          <Link to={"/list?q=Movies"}><li className='hover:font-bold'>Movies</li></Link>
          <Link to={"/list?q=Anime"}><li className='hover:font-bold'>Anime</li></Link>
          <Link to={"/list?q=Anime"}><li className='hover:font-bold'>Anime</li></Link>
        </ul>

        <h1 className='font-bold pt-3 text-xl'>Playlist</h1>
        <ul className='p-1'>
          <Link to={"/list?q=TUF"}><li className='hover:font-bold'>TUF</li></Link>
          <Link to={"/list?q=Namate React"}><li className='hover:font-bold'>Namate React</li></Link>
          <Link to={"/list?q=Cricket India"}><li className='hover:font-bold'>Cricket India</li></Link>
        </ul>

        <h1 className='font-bold pt-3 text-xl'>Watch Later</h1>
        <ul className='p-1'>
          <Link to={"/list?q=Carryminati"}><li className='hover:font-bold'>Carryminati</li></Link>
          <Link to={"/list?q=Stocks"}><li className='hover:font-bold'>Stocks</li></Link>
          <Link to={"/list?q=Sanju Samson"}><li className='hover:font-bold'>Sanju Samson</li></Link>
          <Link to={"/list?q=KKR"}><li className='hover:font-bold'>KKR</li></Link>
        </ul>

        <h1 className='font-bold pt-3 text-xl'>Playlist</h1>
        <ul className='p-1'>
          <Link to={"/list?q=Marvel"}><li className='hover:font-bold'>Marvel</li></Link>
          <Link to={"/list?q=DC"}><li className='hover:font-bold'>DC</li></Link>
          <Link to={"/list?q=Batman"}><li className='hover:font-bold'>Batman</li></Link>
          <Link to={"/list?q=Moives"}><li className='hover:font-bold'>Moives</li></Link>
        </ul>
    </div>
  )
}

export default Sidebar

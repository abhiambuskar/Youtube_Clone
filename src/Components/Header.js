import React, { useEffect, useState, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toggleMenu } from '../utils/appSlice';
import { searchUrl, YOUTUBE_API_KEY, YOUTUBE_SEARCH_URL, YOUTUBE_SEARCH_URL_FEED } from '../utils/constants';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { cacheresults } from '../utils/searchSlice';


const Header = () => {
  const dispatch = useDispatch();
  const [search, setsearch] = useState("")
  const [searchList, setsearchList] = useState([])
  const [showsearchList, setshowsearchList] = useState(false)
  // console.log(search)

  const searchcache = useSelector((store) => store.search)
  const inputEl = useRef(null);
  useEffect(() =>{
    inputEl.current.focus();
    const timer = setTimeout( () => {
      if(searchcache[search]){

      }else{
        fetchdata()
      }

    }, 200)

    return () =>{
      clearTimeout(timer)
    }
  },[search])

  const fetchdata = async () =>{
    console.log("Api called - " +  search)
    const data = await fetch(YOUTUBE_SEARCH_URL + search)
    const json = await data.json()

     //console.log(json[0])
     setsearchList(json[1])

     dispatch(cacheresults({
      [search]:json[1]
     }))
  }

  const toggleHandler = ()=>{
    dispatch(toggleMenu())
  }


  // const searchYouTubeVideos = async (query) => {
  //     const params = new URLSearchParams({
  //         part: 'snippet',
  //         maxResults: 25, // Number of videos to fetch
  //         q: query, // Search query
  //         type: 'video',
  //         key: YOUTUBE_API_KEY
  //     });

  //     try {
  //         const response = await fetch(`${YOUTUBE_SEARCH_URL_FEED}?${params}`);
  //         const data = await response.json();
  //         console.log("search is " + search)
  //         console.log(data)
  //         return data.items;
  //     } catch (error) {
  //         console.error('Error fetching YouTube videos:', error);
  //         return [];
  //     }


  //     // try {
  //     //   const response = await fetch(searchUrl + encodeURIComponent(query));
  //     //   const data = await response.json();
  //     //   return data.items;
  //     // } catch (error) {
  //     //   console.error('Error fetching search results:', error);
  //     //   return [];
  //     // }
  // };


  // Add state to store search results
const [searchResults, setSearchResults] = useState([]);
//const navigate = useNavigate();
const handleSearch = async () => {
   if (!search.trim()) return;
    
    // Navigate immediately
    window.location.href = `/list?q=${encodeURIComponent(search)}`;
};

// Update the function to store results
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
              console.log(data);
              
              // Store the results in state
              setSearchResults(data.items || []);
              return data.items;
          } catch (error) {
              console.error('Error fetching YouTube videos:', error);
              setSearchResults([]);
              return [];
          }
      };
  return (
    <div className='grid grid-flow-col shadow-lg bg-blue-200'>
      <div className='flex col-span-1'>
        <img className='h-12 m-2 p-2 cursor-pointer' alt="browse" src="https://cdn-icons-png.flaticon.com/512/1828/1828859.png" onClick={ () => toggleHandler()}/>
        <a href='/'>
        <img alt="logo"className='h-12 m-2 p-2 cursor-pointer ' src="https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/youtube-icon.png"/></a>

      </div>

      <div className='col-span-10 p-3'>
        <input type='text' className='text-center  w-1/2 border border-gray-600 rounded-l-full p-2' 
        value={search} ref={inputEl}
        onChange={(e) => setsearch(e.target.value)}
        onFocus={()=> setshowsearchList(true)}
        onBlur={()=> setshowsearchList(false)}
        />
        <a href={`/list?q=${search}`}> <button className='border border-gray-600  rounded-r-full p-2' onClick={handleSearch}>🔍</button> </a>


        {showsearchList && <div className='fixed absolute bg-white p-2 m-2 shadow-lg rounded-lg w-[30rem]'>
          <ul>
            {searchList.map((s) =>(
              <li className='p-1 m-1 hover:bg-gray-200 shadow-sm' key={s}>🔍{s}</li>              
            ))}  
          </ul>
        </div>}
      </div>

      <div>     
        <img alt="user" className='h-12 m-2 p-2 col-span-1 hover:cursor-pointer' src="https://cdn-icons-png.flaticon.com/512/149/149071.png"/>
      </div>


      
    </div>
  )
}

export default Header

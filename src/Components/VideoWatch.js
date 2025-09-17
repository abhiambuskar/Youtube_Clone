import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import useVideoDetails from '../hooks/useVideoDetails';
import Livefeed from './Livefeed';
import RecommendFeed from './RecommendFeed';
import CommentsContainer from './CommentsContainer';
import { useDispatch } from 'react-redux';
import { closeMenu } from '../utils/appSlice';

const VideoWatch = () => {

    const dispatch = useDispatch();
        const [readmore, setreadmore] = useState("React More")
    useEffect(()=>{
        dispatch(closeMenu())
    },[dispatch])
    const [searchParams] = useSearchParams();
    const videoId = searchParams.get('v');
    const { video, loading, error } = useVideoDetails(videoId);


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

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;
    if (!video) return <div>Video not found</div>;
    const {snippet, statistics} =video
    return (
        <div className='flex'>
            <div className='p-1 mt-5 pl-20'>
                <iframe className='' width="720"
                    height="385"
                    src={"https://www.youtube.com/embed/" + videoId}
                    title="YouTube video player" 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                    referrerPolicy="strict-origin-when-cross-origin" 
                    allowFullScreen></iframe>  

                <div className='w-[750px] '>
                    <h3 className='text-xl font-bold '>{snippet.title}</h3>
                    <div className=''>
                        
                        <div className='flex'>
                            <ul className='flex justify-between '>
                                <li className=''><h3 className='font-bold p-2 '>{snippet.channelTitle}</h3></li>
                                <li className='px-5' >
                                    <button className='rounded-full p-2  font-bold bg-gray-200 hover:bg-gray-300'>Subscribe</button>
                                </li>
                                <li className='px-24'>
                                    <button className='rounded-l-full p-2 font-bold bg-gray-200 hover:bg-gray-300'>👍🏻{formatNumber(statistics.likeCount)}</button>
                                    <button className='rounded-r-full p-2 bg-gray-200 font-bold hover:bg-gray-300'>|👎🏻</button>
                                </li>
                            </ul>
                        </div>    
                        <div className='h-auto w-[680px] rounded-lg p-2 m-2 bg-gray-200'>
                            <h4 className='font-bold'>{formatNumber(statistics.viewCount)} View</h4>
                            {readmore === "Read More" ?
                            <p className='text-sm font-bol'>{(snippet.description).slice(0,150)} </p>:
                            <p className='text-sm font-bol'>{(snippet.description)} </p>
                            }

                            <span onClick={()=>{
                                if(readmore === "Read More"){
                                    setreadmore("Read Less")
                                }else{
                                    setreadmore("Read More")
                                }
                            }} className='font-bold hover:cursor-pointer'> {readmore}...</span>
                        </div>
                    </div>
                </div>
                <CommentsContainer/>
            </div>
            {/* Video player */}

            <div className=''>
                <Livefeed />
                <RecommendFeed id={videoId}/>
                
            </div>
            
        </div>
    );
};

export default VideoWatch;
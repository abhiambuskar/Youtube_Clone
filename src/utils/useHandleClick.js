// src/hooks/useVideoInfo.js
import { useState } from 'react';
import { YOUTUBE_API_KEY, YOUTUBE_SEARCH_URL_FEED } from '../utils/constants';

const useHandleClick = () => {
    const [searchResults, setSearchResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const searchYouTubeVideos = async (query) => {
        if (!query?.trim()) {
            setError('Query cannot be empty');
            return [];
        }

        setLoading(true);
        setError(null);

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
            
            const results = data.items || [];
            setSearchResults(results);
            return results;
        } catch (err) {
            console.error('Error fetching YouTube videos:', err);
            setError('Failed to fetch videos');
            setSearchResults([]);
            return [];
        } finally {
            setLoading(false);
        }
    };

    const clearResults = () => {
        setSearchResults([]);
        setError(null);
    };

    return {
        searchResults,
        loading,
        error,
        searchYouTubeVideos, // This is the function you'll call
        clearResults
    };
};

export default useHandleClick;
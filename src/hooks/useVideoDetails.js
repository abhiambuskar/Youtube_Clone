import { useState, useEffect } from 'react';
import { YOUTUBE_API_KEY } from '../utils/constants';

const useVideoDetails = (videoId) => {
    const [video, setVideo] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!videoId) return;

        const fetchVideoDetails = async () => {
            setLoading(true);
            setError(null);
            
            const params = new URLSearchParams({
                part: 'snippet,statistics,contentDetails',
                id: videoId,
                key: YOUTUBE_API_KEY
            });

            try {
                const response = await fetch(`https://www.googleapis.com/youtube/v3/videos?${params}`);
                const data = await response.json();
                
                if (data.items && data.items.length > 0) {
                    setVideo(data.items[0]);
                } else {
                    setError('Video not found');
                }
            } catch (err) {
                setError('Error fetching video details');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchVideoDetails();
    }, [videoId]);

    return { video, loading, error };
};

export default useVideoDetails;
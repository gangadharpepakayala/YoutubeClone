import React, { useState, useEffect } from 'react'
import axios from 'axios'
import './Home.css'

const Home = ({ selectedCategory, onVideoClick, apiKey, searchQuery }) => {
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        setLoading(true)
        
        let query = selectedCategory || 'latest music'
        
        // If search query is provided, use it instead
        if (searchQuery) {
          query = searchQuery
        }

        const response = await axios.get(
          `https://www.googleapis.com/youtube/v3/search?q=${query}&part=snippet&type=video&maxResults=20&order=relevance&key=${apiKey}`
        )

        // Get video IDs to fetch additional statistics
        const videoIds = response.data.items.map(item => item.id.videoId).join(',')
        
        const statsResponse = await axios.get(
          `https://www.googleapis.com/youtube/v3/videos?id=${videoIds}&part=statistics,contentDetails&key=${apiKey}`
        )

        // Merge statistics with video data
        const videosWithStats = response.data.items.map((video, index) => {
          const stats = statsResponse.data.items[index]
          return {
            ...video,
            statistics: stats?.statistics || {},
            contentDetails: stats?.contentDetails || {}
          }
        })

        setVideos(videosWithStats)
      } catch (error) {
        console.error('Error fetching videos:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchVideos()
  }, [selectedCategory, searchQuery, apiKey])

  const formatViews = (views) => {
    if (!views) return '0 views'
    const num = parseInt(views)
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M'
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K'
    return num
  }

  const getTimeAgo = (publishedAt) => {
    if (!publishedAt) return '2 days ago'
    const now = new Date()
    const published = new Date(publishedAt)
    const diffTime = Math.abs(now - published)
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays < 1) return 'today'
    if (diffDays === 1) return '1 day ago'
    if (diffDays < 7) return `${diffDays} days ago`
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`
    return `${Math.floor(diffDays / 30)} months ago`
  }

  const getDurationFromISO = (duration) => {
    if (!duration) return '12:34'
    // PT format: PThhHmmMss
    const regex = /PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/
    const matches = duration.match(regex)
    const hours = matches?.[1] || '0'
    const minutes = matches?.[2] || '0'
    const seconds = matches?.[3] || '0'
    
    if (parseInt(hours) > 0) {
      return `${hours}:${minutes.padStart(2, '0')}:${seconds.padStart(2, '0')}`
    }
    return `${minutes}:${seconds.padStart(2, '0')}`
  }

  if (loading) {
    return <div className="loadingContainer">Loading videos...</div>
  }

  return (
    <div className="homeContainer">
      <div className="videosGrid">
        {videos.map((video) => (
          <div
            key={video.id.videoId}
            className="videoCard"
            onClick={() => onVideoClick(video.id.videoId)}
          >
            <div className="videoThumbnail">
              <img
                src={video.snippet.thumbnails.high.url}
                alt={video.snippet.title}
                className="thumbnailImage"
              />
              <span className="videoDuration">
                {getDurationFromISO(video.contentDetails.duration)}
              </span>
            </div>
            <div className="videoDetails">
              <h3 className="videoTitle">{video.snippet.title}</h3>
              <p className="channelName">{video.snippet.channelTitle}</p>
              <p className="videoStats">
                {formatViews(video.statistics?.viewCount)} views • {getTimeAgo(video.snippet.publishedAt)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home

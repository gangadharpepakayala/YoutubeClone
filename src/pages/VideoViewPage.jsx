import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import './VideoViewPage.css'

const VideoViewPage = ({ apiKey }) => {
  const { videoId } = useParams()
  const navigate = useNavigate()
  const [video, setVideo] = useState(null)
  const [relatedVideos, setRelatedVideos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!videoId) return

    const fetchVideoDetails = async () => {
      try {
        setLoading(true)
        
        // Fetch video details
        const videoRes = await axios.get(
          `https://www.googleapis.com/youtube/v3/videos?id=${videoId}&part=snippet,statistics,contentDetails&key=${apiKey}`
        )

        if (videoRes.data.items.length > 0) {
          setVideo(videoRes.data.items[0])
        }

        // Fetch related videos
        const relatedRes = await axios.get(
          `https://www.googleapis.com/youtube/v3/search?relatedToVideoId=${videoId}&part=snippet&type=video&maxResults=10&key=${apiKey}`
        )
        setRelatedVideos(relatedRes.data.items)
      } catch (error) {
        console.error('Error fetching video details:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchVideoDetails()
  }, [videoId, apiKey])

  const handleVideoClick = (id) => {
    navigate(`/video/${id}`)
    window.scrollTo(0, 0)
  }

  if (loading) {
    return <div className="loadingContainer">Loading...</div>
  }

  if (!video) {
    return <div className="loadingContainer">Video not found</div>
  }

  const channelImage = 'https://via.placeholder.com/48?text=Channel'
  const viewCount = (parseInt(video.statistics.viewCount) / 1000000).toFixed(1)
  const likeCount = (parseInt(video.statistics.likeCount || 0) / 1000).toFixed(0)

  return (
    <div className="videoViewPageContainer">
      {/* Main Video Section */}
      <div className="videoMainSection">
        <div className="videoPlayer">
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
            title={video.snippet.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        {/* Video Info */}
        <div className="videoInfo">
          <h2 className="videoTitle">{video.snippet.title}</h2>

          <div className="videoMeta">
            <div className="metaLeft">
              <span className="viewCount">{viewCount}M views</span>
              <span className="separator">•</span>
              <span className="uploadDate">
                {new Date(video.snippet.publishedAt).toLocaleDateString()}
              </span>
            </div>

            <div className="metaRight">
              <button className="actionBtn likeBtn">👍 {likeCount}K</button>
              <button className="actionBtn dislikeBtn">👎</button>
              <button className="actionBtn shareBtn">⤴️ Share</button>
              <button className="actionBtn saveBtn">💾 Save</button>
              <button className="actionBtn moreBtn">⋯</button>
            </div>
          </div>

          {/* Channel Info */}
          <div className="channelSection">
            <div className="channelLeft">
              <img src={channelImage} alt="Channel" className="channelImage" />
              <div className="channelInfo">
                <h3 className="channelName">{video.snippet.channelTitle}</h3>
                <span className="subscriberCount">1.2M subscribers</span>
              </div>
              <button className="subscribeBtn">Subscribe</button>
            </div>
          </div>

          {/* Description */}
          <div className="descriptionSection">
            <p className="description">
              {video.snippet.description.substring(0, 500)}...
            </p>
            <button className="showMoreBtn">Show more</button>
          </div>

          {/* Comments Section */}
          <div className="commentsSection">
            <h3 className="commentsTitle">Comments</h3>
            <div className="commentInput">
              <img src={channelImage} alt="Your profile" className="profileImage" />
              <input
                type="text"
                placeholder="Add a comment..."
                className="commentBox"
              />
            </div>
            <div className="commentItem">
              <img src={channelImage} alt="Commenter" className="profileImage" />
              <div className="commentContent">
                <div className="commentHeader">
                  <span className="commenterName">User Name</span>
                  <span className="commentTime">2 days ago</span>
                </div>
                <p className="commentText">Great video! Very informative.</p>
                <div className="commentActions">
                  <button>👍</button>
                  <button>👎</button>
                  <button>Reply</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Videos Section */}
      <div className="relatedVideosSection">
        <h3 className="relatedTitle">Recommended</h3>
        <div className="relatedVideosList">
          {relatedVideos.map((video) => (
            <div
              key={video.id.videoId}
              className="relatedVideoItem"
              onClick={() => handleVideoClick(video.id.videoId)}
            >
              <div className="relatedVideoThumbnail">
                <img
                  src={video.snippet.thumbnails.medium.url}
                  alt={video.snippet.title}
                />
                <span className="videoDuration">12:34</span>
              </div>
              <div className="relatedVideoInfo">
                <h4 className="relatedVideoTitle">{video.snippet.title}</h4>
                <p className="relatedVideoChannel">{video.snippet.channelTitle}</p>
                <p className="relatedVideoStats">1.2M views • 2 days ago</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default VideoViewPage

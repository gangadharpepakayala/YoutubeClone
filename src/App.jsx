import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom'
import './App.css'
import NavBar from './shared/navBar/navBar'
import SideBar from './shared/sideBar/SideBar'
import Home from './pages/Home'
import VideoViewPage from './pages/VideoViewPage'

const API_KEY = 'AIzaSyApBgpPub0Kq52Hg3lT8H2FaiDIqLUfjM0'

function AppContent() {
  const [selectedCategory, setSelectedCategory] = useState('latest music')
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  const handleCategorySelect = (category) => {
    setSelectedCategory(category)
    setSearchQuery('')
    navigate('/')
  }

  const handleSearch = (query) => {
    setSearchQuery(query)
    setSelectedCategory('')
    navigate('/')
  }

  const handleVideoClick = (videoId) => {
    navigate(`/video/${videoId}`)
  }

  return (
    <div className="mainContainer">
      <NavBar onSearch={handleSearch} />

      <div className="bodyContainer">
        <div className="sideBar">
          <SideBar
            onCategorySelect={handleCategorySelect}
            selectedCategory={selectedCategory}
          />
        </div>

        <div className="contentSection">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  selectedCategory={selectedCategory}
                  onVideoClick={handleVideoClick}
                  apiKey={API_KEY}
                  searchQuery={searchQuery}
                />
              }
            />
            <Route
              path="/video/:videoId"
              element={<VideoViewPage apiKey={API_KEY} />}
            />
          </Routes>
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App

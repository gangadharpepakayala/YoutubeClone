import React, { useState } from 'react'
import './navBar.css'
import logo from '../../assets/Images/youtubeLogo.png'

const NavBar = ({ onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      onSearch(searchQuery)
      setSearchQuery('')
    }
  }

  return (
    <div className="navBar">
      <div className="logoDiv">
        <img className="logo" src={logo} alt="YouTube Logo" />
        <h4 className='logoTitle'>YouTube</h4>
      </div>

      <form className="searchContainer" onSubmit={handleSearch}>
        <input
          type="text"
          className="searchInput"
          placeholder="Search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="searchBtn">
          🔍
        </button>
      </form>

      <div className="navRight">
   
      </div>
    </div>
  )
}

export default NavBar
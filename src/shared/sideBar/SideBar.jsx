import React from 'react'
import './SideBar.css'

const SideBar = ({ onCategorySelect, selectedCategory }) => {
  const menuItems = [
    { id: 1, label: 'Music', icon: '♫', category: 'latest music' },
    { id: 2, label: 'Movies', icon: '🎬', category: 'latest movies' },
    { id: 3, label: 'Electronics', icon: '💻', category: 'electronic gadgets' },
  ]

  const handleCategoryClick = (category) => {
    onCategorySelect(category)
  }

  return (
    <div className="sideBarContainer">
      <div className="exploreLabel">Explore</div>
      {menuItems.map((item) => (
        <div 
          key={item.id} 
          className={`sideBarItem ${selectedCategory === item.category ? 'active' : ''}`}
          onClick={() => handleCategoryClick(item.category)}
        >
          <span className="itemIcon">{item.icon}</span>
          <span className="itemLabel">{item.label}</span>
        </div>
      ))}
    </div>
  )
}

export default SideBar
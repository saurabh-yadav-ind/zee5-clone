import React, { useState, useEffect } from 'react';
import SearchModal from './SearchModal';

const Header = () => {
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [activeSection, setActiveSection] = useState('Home');
  const [showMoreDropdown, setShowMoreDropdown] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showMoreDropdown && !event.target.closest('.dropdown-container')) {
        setShowMoreDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showMoreDropdown]);

  const menuItems = [
    { name: 'Home', href: '#home', icon: 'fas fa-home' },
    { name: 'TV Shows', href: '#tv-shows', icon: 'fas fa-tv' },
    { name: 'Movies', href: '#movies', icon: 'fas fa-film' },
    { name: 'WebSeries', href: '#webseries', icon: 'fas fa-play-circle' },
    { name: 'News', href: '#news', icon: 'fas fa-newspaper' }
  ];

  const moreOptions = [
    { name: 'Premium', href: '#premium', icon: 'fas fa-crown' },
    { name: 'Live TV', href: '#live-tv', icon: 'fas fa-broadcast-tower' },
    { name: 'Music', href: '#music', icon: 'fas fa-music' },
    { name: 'Rent', href: '#rent', icon: 'fas fa-shopping-cart' },
    { name: 'Kids', href: '#kids', icon: 'fas fa-child' },
    { name: 'Videos', href: '#videos', icon: 'fas fa-video' },
    { name: 'Channels', href: '#channels', icon: 'fas fa-satellite-dish' }
  ];

  const handleNavClick = (item) => {
    setActiveSection(item.name);
    setMobileMenuOpen(false);
    
    // Scroll to section if it exists
    const element = document.querySelector(item.href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSearch = () => {
    if (searchQuery.length > 2) {
      setShowSearchModal(true);
    }
  };

  return (
    <header className="bg-zee5-dark h-20 w-full flex items-center justify-center relative">
      <nav className="w-full flex items-center justify-between px-4 max-w-7xl">
        {/* Logo and Navigation */}
        <div className="flex items-center space-x-8">
          {/* ZEE5 Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => handleNavClick({ name: 'Home', href: '#home' })}>
            <div className="text-2xl font-bold text-white">
              <span className="zee5-gradient">ZEE</span>
              <span className="text-white">5</span>
            </div>
          </div>
          
          {/* Main Navigation */}
          <ul className="hidden lg:flex items-center space-x-6">
            {menuItems.map((item, index) => (
              <li key={index}>
                <a 
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item);
                  }}
                  className={`text-white hover:text-white hover:border-b-2 hover:border-white transition-all duration-300 pb-1 ${
                    activeSection === item.name ? 'border-b-2 border-white' : ''
                  }`}
                >
                  {item.name}
                </a>
              </li>
            ))}
            
            {/* More Dropdown */}
            <li className="relative dropdown-container">
              <button
                onClick={() => setShowMoreDropdown(!showMoreDropdown)}
                className="text-white hover:text-white hover:border-b-2 hover:border-white transition-all duration-300 pb-1 flex items-center space-x-1"
              >
                <span>More</span>
                <i className={`fas fa-chevron-down text-xs transition-transform duration-300 ${
                  showMoreDropdown ? 'rotate-180' : ''
                }`}></i>
              </button>
              
              {/* Dropdown Menu */}
              {showMoreDropdown && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-zee5-dark border border-zee5-gray rounded-lg shadow-xl z-50">
                  <div className="py-2">
                    {moreOptions.map((option, index) => (
                      <a
                        key={index}
                        href={option.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(option);
                          setShowMoreDropdown(false);
                        }}
                        className="flex items-center space-x-3 px-4 py-3 text-white hover:bg-zee5-purple hover:bg-opacity-20 transition-all duration-300"
                      >
                        <i className={`${option.icon} text-sm w-4`}></i>
                        <span className="text-sm">{option.name}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </li>
          </ul>
        </div>

        {/* Search Box */}
        <div className={`hidden md:flex items-center bg-zee5-dark border border-zee5-gray rounded-md px-4 py-2 transition-all duration-300 ${
          searchFocused ? 'w-80 border-zee5-purple' : 'w-72'
        }`}>
          <i className="fas fa-search text-zee5-text mr-3"></i>
          <input
            type="text"
            placeholder="Search for Movies, Shows, Channels etc."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (e.target.value.length > 2) {
                setShowSearchModal(true);
              }
            }}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                handleSearch();
              }
            }}
            className="bg-transparent text-white placeholder-zee5-text outline-none flex-1 text-sm"
          />
          {searchFocused && (
            <i className="fas fa-microphone text-zee5-text ml-2"></i>
          )}
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center space-x-2 md:space-x-4">
          {/* Language Toggle */}
          <div className="bg-zee5-light-gray bg-opacity-20 rounded-full p-2 hover:bg-opacity-40 transition-all duration-300 cursor-pointer">
            <i className="fas fa-a text-white text-sm">
              <sup className="text-xs">अ</sup>
            </i>
          </div>
          
          {/* Login Button */}
          <button 
            className="hidden sm:block bg-transparent text-white border border-white rounded-md px-3 md:px-4 py-2 text-xs md:text-sm font-semibold hover:bg-white hover:text-black transition-all duration-300"
            onClick={() => alert('Login functionality would be implemented here')}
          >
            LOGIN
          </button>
          
          {/* Buy Plan Button */}
          <button 
            className="bg-zee5-purple text-white rounded-md px-3 md:px-4 py-2 text-xs md:text-sm font-semibold hover:bg-purple-600 transition-all duration-300 flex items-center"
            onClick={() => alert('Buy Plan functionality would be implemented here')}
          >
            <i className="fas fa-crown mr-1 md:mr-2"></i>
            <span className="hidden sm:inline">Buy Plan</span>
          </button>
          
          {/* Menu Button */}
          <button 
            className="lg:hidden text-white text-xl"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <i className="fas fa-bars"></i>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-zee5-dark border-t border-zee5-gray">
          <div className="px-4 py-4 space-y-4">
            {/* Mobile Navigation */}
            <ul className="space-y-3">
              {menuItems.map((item, index) => (
                <li key={index}>
                  <a 
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item);
                    }}
                    className={`block text-white hover:text-zee5-purple transition-colors py-2 ${
                      activeSection === item.name ? 'text-zee5-purple' : ''
                    }`}
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
            
            {/* Mobile More Options */}
            <div className="border-t border-zee5-gray pt-4">
              <h3 className="text-zee5-light-gray text-sm font-semibold mb-3">More</h3>
              <ul className="space-y-2">
                {moreOptions.map((option, index) => (
                  <li key={index}>
                    <a 
                      href={option.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(option);
                      }}
                      className="block text-zee5-text hover:text-white transition-colors py-1 text-sm"
                    >
                      {option.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Mobile Search */}
            <div className="border-t border-zee5-gray pt-4">
              <div className="flex items-center bg-zee5-dark border border-zee5-gray rounded-md px-4 py-2">
                <i className="fas fa-search text-zee5-text mr-3"></i>
                <input
                  type="text"
                  placeholder="Search for Movies, Shows..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (e.target.value.length > 2) {
                      setShowSearchModal(true);
                    }
                  }}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleSearch();
                    }
                  }}
                  className="bg-transparent text-white placeholder-zee5-text outline-none flex-1 text-sm"
                />
              </div>
            </div>
            
            {/* Mobile Action Buttons */}
            <div className="border-t border-zee5-gray pt-4 flex space-x-3">
              <button 
                className="flex-1 bg-transparent text-white border border-white rounded-md px-4 py-2 text-sm font-semibold hover:bg-white hover:text-black transition-all duration-300"
                onClick={() => alert('Login functionality would be implemented here')}
              >
                LOGIN
              </button>
              <button 
                className="flex-1 bg-zee5-purple text-white rounded-md px-4 py-2 text-sm font-semibold hover:bg-purple-600 transition-all duration-300 flex items-center justify-center"
                onClick={() => alert('Buy Plan functionality would be implemented here')}
              >
                <i className="fas fa-crown mr-2"></i>
                Buy Plan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Search Modal */}
      <SearchModal 
        isOpen={showSearchModal}
        onClose={() => setShowSearchModal(false)}
        searchQuery={searchQuery}
      />
    </header>
  );
};

export default Header;

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import {
  FaBars, FaTimes, FaPhoneAlt, FaWhatsapp,
  FaChevronDown, FaSearch,
  FaMapMarkerAlt, FaClock, FaUtensils, FaStar
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../../assets/logos/1-removebg-preview.svg?url";
import "./Navbar.css";

const menuCategories = [
  { name: "Pav Bhaji", emoji: "🥘", desc: "Our signature dish", items: "12 items" },
  { name: "Special Thali", emoji: "🍽️", desc: "Complete meal combos", items: "8 items" },
  { name: "Snacks", emoji: "🧆", desc: "Light bites & starters", items: "15 items" },
  { name: "Beverages", emoji: "🥤", desc: "Fresh drinks & lassi", items: "10 items" },
  { name: "Desserts", emoji: "🍮", desc: "Sweet endings", items: "6 items" },
];

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "#about" },
  { name: "Menu", href: "#menu", hasDropdown: true },
  { name: "Gallery", href: "#gallery" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");
  const [hoveredDropdown, setHoveredDropdown] = useState(null);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [hoveredIcon, setHoveredIcon] = useState(null);
  
  const navRef = useRef(null);
  const searchInputRef = useRef(null);
  const dropdownTimeoutRef = useRef(null);

  // Handle scroll with throttle
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 30);
          ticking = false;
        });
        ticking = true;
      }
    };
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMenuOpen(false);
        setHoveredDropdown(null);
        setShowSearch(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setHoveredDropdown(null);
        setShowSearch(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  // Auto-focus search
  useEffect(() => {
    if (showSearch && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [showSearch]);

  const handleLinkClick = useCallback((name) => {
    setActiveLink(name);
    setMenuOpen(false);
    setHoveredDropdown(null);
  }, []);

  const handleDropdownHover = useCallback((name) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setHoveredDropdown(name);
  }, []);

  const handleDropdownLeave = useCallback(() => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setHoveredDropdown(null);
    }, 150);
  }, []);

  return (
    <>
      {/* Top Bar - Contact Info & Offers */}
      <div className={`top-bar ${scrolled ? 'hidden' : ''}`}>
        <div className="top-bar-gradient">
          <div className="top-bar-container">
            <div className="top-bar-content">
              <div className="top-bar-left">
                <a 
                  href="tel:+919825112831" 
                  className="top-bar-link"
                  onMouseEnter={() => setHoveredIcon('phone')}
                  onMouseLeave={() => setHoveredIcon(null)}
                >
                  <FaPhoneAlt className={`top-bar-icon ${hoveredIcon === 'phone' ? 'shake' : ''}`} />
                  <span>+91 98251 12831</span>
                </a>
                <span className="top-bar-separator">|</span>
                <a 
                  href="https://wa.me/919773005851" 
                  className="top-bar-link"
                  onMouseEnter={() => setHoveredIcon('whatsapp')}
                  onMouseLeave={() => setHoveredIcon(null)}
                >
                  <FaWhatsapp className={`top-bar-icon ${hoveredIcon === 'whatsapp' ? 'bounce' : ''}`} />
                  <span>Order on WhatsApp</span>
                </a>
              </div>
              <div className="top-bar-right">
                <span className="top-bar-info">
                  <FaClock className="top-bar-info-icon pulse" />
                  <span>11 AM - 11 PM</span>
                </span>
                <span className="top-bar-info">
                  <FaMapMarkerAlt className="top-bar-info-icon pulse" />
                  <span>Vesu, Surat</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <motion.nav
        ref={navRef}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, type: "spring", stiffness: 100, damping: 20 }}
        className={`navbar ${scrolled ? 'scrolled' : ''}`}
      >
        <div className="navbar-container">
          <div className="navbar-content">
            
            {/* Logo with shine effect */}
            <motion.a
              href="/"
              className="navbar-logo"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              onMouseEnter={() => setHoveredIcon('logo')}
              onMouseLeave={() => setHoveredIcon(null)}
            >
              <div className="navbar-logo-container">
                <img
                  src={logo}
                  alt="Mahesh Pavbhaji"
                  className="navbar-logo-img"
                  loading="eager"
                />
                <div className={`navbar-logo-shine ${hoveredIcon === 'logo' ? 'active' : ''}`}></div>
              </div>
            </motion.a>

            {/* Desktop Navigation - Centered */}
            <div className="navbar-desktop">
              <div className="navbar-links">
                {navLinks.map((link) => (
                  <div
                    key={link.name}
                    className="navbar-link-item"
                    onMouseEnter={() => link.hasDropdown && handleDropdownHover(link.name)}
                    onMouseLeave={handleDropdownLeave}
                  >
                    <a
                      href={link.href}
                      onClick={() => handleLinkClick(link.name)}
                      className={`navbar-link ${activeLink === link.name ? 'active' : ''}`}
                    >
                      <span className="navbar-link-text">{link.name}</span>
                      {link.hasDropdown && (
                        <FaChevronDown 
                          className={`navbar-link-icon ${hoveredDropdown === link.name ? 'rotated' : ''}`}
                        />
                      )}
                      
                      {/* Ripple effect on hover */}
                      <span className="navbar-link-ripple"></span>
                    </a>

                    {/* Active Indicator with glow */}
                    {activeLink === link.name && (
                      <motion.div
                        layoutId="activeNav"
                        className="navbar-active-indicator"
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      />
                    )}

                    {/* Dropdown Menu with enhanced animation */}
                    <AnimatePresence>
                      {hoveredDropdown === link.name && link.hasDropdown && (
                        <motion.div
                          initial={{ opacity: 0, y: 20, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 20, scale: 0.95 }}
                          transition={{ duration: 0.2, type: "spring", stiffness: 300 }}
                          className="navbar-dropdown"
                          onMouseEnter={() => handleDropdownHover(link.name)}
                          onMouseLeave={handleDropdownLeave}
                        >
                          {/* Animated border */}
                          <div className="navbar-dropdown-border"></div>
                          
                          {/* Dropdown Header */}
                          <div className="navbar-dropdown-header">
                            <h3 className="navbar-dropdown-title">Popular Categories</h3>
                          </div>
                          
                          {/* Dropdown Items with stagger animation */}
                          <div className="navbar-dropdown-items">
                            {menuCategories.map((item, index) => (
                              <motion.a
                                key={item.name}
                                href={`#${item.name.toLowerCase().replace(' ', '-')}`}
                                className="navbar-dropdown-item"
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                                whileHover={{ x: 5 }}
                              >
                                <span className="navbar-dropdown-emoji">{item.emoji}</span>
                                <div className="navbar-dropdown-content">
                                  <div className="navbar-dropdown-name-row">
                                    <span className="navbar-dropdown-name">{item.name}</span>
                                    <span className="navbar-dropdown-items-count">{item.items}</span>
                                  </div>
                                  <p className="navbar-dropdown-desc">{item.desc}</p>
                                </div>
                                <span className="navbar-dropdown-arrow">→</span>
                              </motion.a>
                            ))}
                          </div>
                          
                          {/* Dropdown Footer */}
                          <div className="navbar-dropdown-footer">
                            <a href="#menu" className="navbar-dropdown-footer-link">
                              View Full Menu
                              <span className="navbar-dropdown-footer-arrow">→</span>
                            </a>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Icons - Only Search */}
            <div className="navbar-icons">
              {/* Search with enhanced animation */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowSearch(!showSearch)}
                className={`navbar-icon-btn ${showSearch ? 'active' : ''}`}
                aria-label="Search"
                onMouseEnter={() => setHoveredIcon('search')}
                onMouseLeave={() => setHoveredIcon(null)}
              >
                <FaSearch className={`navbar-icon ${hoveredIcon === 'search' ? 'search-spin' : ''}`} />
                {showSearch && (
                  <motion.span 
                    className="navbar-icon-active"
                    layoutId="iconActive"
                  />
                )}
              </motion.button>

              {/* Mobile Menu Toggle with animation */}
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setMenuOpen(!menuOpen)}
                className={`navbar-mobile-toggle ${menuOpen ? 'active' : ''}`}
                aria-label="Toggle menu"
                onMouseEnter={() => setHoveredIcon('menu')}
                onMouseLeave={() => setHoveredIcon(null)}
              >
                <AnimatePresence mode="wait">
                  {menuOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <FaTimes size={18} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <FaBars size={18} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>

          {/* Search Bar with slide animation */}
          <AnimatePresence>
            {showSearch && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="navbar-search"
              >
                <div className="navbar-search-container">
                  <FaSearch className="navbar-search-icon" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search for pav bhaji, thali, snacks..."
                    className="navbar-search-input"
                  />
                  {searchQuery && (
                    <motion.button
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      onClick={() => setSearchQuery('')}
                      className="navbar-search-clear"
                    >
                      <FaTimes />
                    </motion.button>
                  )}
                  
                  {/* Search suggestions (optional) */}
                  {searchQuery && (
                    <motion.div 
                      className="navbar-search-suggestions"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <div className="navbar-suggestion-item">
                        <FaUtensils />
                        <span>Pav Bhaji</span>
                      </div>
                      <div className="navbar-suggestion-item">
                        <FaStar />
                        <span>Special Thali</span>
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>

      {/* Mobile Menu with enhanced animation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
            className="navbar-mobile-menu"
          >
            <div className="navbar-mobile-container">
              {/* Mobile Navigation Links with stagger */}
              <div className="navbar-mobile-links">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={() => handleLinkClick(link.name)}
                    className={`navbar-mobile-link ${activeLink === link.name ? 'active' : ''}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 5 }}
                  >
                    <span>{link.name}</span>
                    {activeLink === link.name && (
                      <motion.span 
                        className="navbar-mobile-link-indicator"
                        layoutId="mobileActive"
                      />
                    )}
                  </motion.a>
                ))}
              </div>

              {/* Mobile User Actions */}
              <motion.div 
                className="navbar-mobile-actions"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <motion.a
                  href="tel:+919825112831"
                  className="navbar-mobile-action"
                  whileHover={{ x: 5 }}
                  onMouseEnter={() => setHoveredIcon('mobile-phone')}
                  onMouseLeave={() => setHoveredIcon(null)}
                >
                  <FaPhoneAlt className={`navbar-mobile-action-icon phone ${hoveredIcon === 'mobile-phone' ? 'shake' : ''}`} />
                  <span className="navbar-mobile-action-text">Call Us: +91 98251 12831</span>
                </motion.a>
                <motion.a
                  href="https://wa.me/919773005851"
                  className="navbar-mobile-action"
                  whileHover={{ x: 5 }}
                  onMouseEnter={() => setHoveredIcon('mobile-wa')}
                  onMouseLeave={() => setHoveredIcon(null)}
                >
                  <FaWhatsapp className={`navbar-mobile-action-icon whatsapp ${hoveredIcon === 'mobile-wa' ? 'bounce' : ''}`} />
                  <span className="navbar-mobile-action-text">WhatsApp Order</span>
                </motion.a>
              </motion.div>

              {/* Mobile Stats */}
              <motion.div 
                className="navbar-mobile-stats"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <div className="navbar-mobile-stats-grid">
                  <motion.div 
                    className="navbar-mobile-stat"
                    whileHover={{ y: -3 }}
                  >
                    <div className="navbar-mobile-stat-number">30+</div>
                    <div className="navbar-mobile-stat-label">Years</div>
                  </motion.div>
                  <motion.div 
                    className="navbar-mobile-stat"
                    whileHover={{ y: -3 }}
                  >
                    <div className="navbar-mobile-stat-number">50+</div>
                    <div className="navbar-mobile-stat-label">Dishes</div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer */}
      <div className={`navbar-spacer ${scrolled ? 'scrolled' : ''}`} />
    </>
  );
};

export default Navbar;
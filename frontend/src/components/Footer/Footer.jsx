import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { 
  FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp, FaEnvelope, 
  FaClock, FaInstagram, FaFacebook, FaTwitter, 
  FaHeart, FaUtensils, FaArrowUp 
} from "react-icons/fa";
import logo from "../../assets/logos/mpr-logo.webp";
import "./Footer.css";

const Footer = () => {
  const footerRef = useRef(null);
  const topRef = useRef(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Menu", href: "#menu" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ];

  const contactInfo = [
    { icon: <FaMapMarkerAlt />, text: "Shop No. 36, Four Point Complex, VIP Road, Vesu, Surat - 395007" },
    { icon: <FaPhoneAlt />, text: "+91 98251 12831" },
    { icon: <FaWhatsapp />, text: "+91 98251 12831" },
    { icon: <FaEnvelope />, text: "hello@maheshpavbhaji.com" },
    { icon: <FaClock />, text: "11:00 AM - 11:00 PM (Daily)" },
  ];

  const socialLinks = [
    { icon: <FaInstagram />, href: "#", color: "instagram" },
    { icon: <FaFacebook />, href: "https://www.facebook.com/maheshpavbhajiadajan/", color: "facebook", target: "_blank", rel: "noopener noreferrer" },
    { icon: <FaTwitter />, href: "#", color: "twitter" },
  ];

  // Animation variants
  const footerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.5 }
    })
  };

  return (
    <motion.footer
      ref={footerRef}
      className="footer"
      variants={footerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      {/* Decorative Top Wave */}
      <div className="footer-top-wave" />

      {/* Floating Food Icons Background */}
      <div className="footer-bg-icons">
        <span className="icon-1">🥘</span>
        <span className="icon-2">🍜</span>
        <span className="icon-3">🍕</span>
        <span className="icon-4">🥤</span>
      </div>

      <div className="footer-container">
        {/* Main Footer Content */}
        <div className="footer-grid">
          
          {/* Logo & Description */}
          <motion.div 
            className="footer-brand"
            custom={0}
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="brand-header">
              <img
                src={logo}
                alt="Mahesh Pavbhaji"
                className="brand-logo"
              />
              <div>
                <h2 className="brand-title">
                  <span>Mahesh</span>
                  <span className="brand-highlight">Pavbhaji</span>
                </h2>
                <p className="brand-since">Since 1976 · Pure Veg</p>
              </div>
            </div>
            <p className="brand-description">
              Serving the authentic taste of Surat since 1976. Our secret blend of spices and fresh ingredients make every bite memorable.
            </p>
            <div className="social-links">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target={social.target}
                  rel={social.rel}
                  whileHover={{ y: -3, scale: 1.1 }}
                  className={`social-link ${social.color}`}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div 
            className="footer-links"
            custom={1}
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="link-list">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="link-item">
                    <span className="link-dot" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div 
            className="footer-contact"
            custom={2}
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="footer-heading">Contact Info</h3>
            <ul className="contact-list">
              {contactInfo.map((item, index) => (
                <li key={index} className="contact-item">
                  <span className="contact-icon">{item.icon}</span>
                  <span className="contact-text">{item.text}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Opening Hours */}
          <motion.div 
            className="footer-hours"
            custom={3}
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="hours-card">
              <h3 className="hours-title">
                <FaClock className="hours-icon" />
                Opening Hours
              </h3>
              <div className="hours-list">
                <div className="hours-item">
                  <span className="days">Monday - Friday</span>
                  <span className="time">11:00 - 23:00</span>
                </div>
                <div className="hours-item">
                  <span className="days">Saturday - Sunday</span>
                  <span className="time">11:00 - 23:30</span>
                </div>
                <div className="hours-status">
                  <p className="status-text">
                    <span className="status-dot" />
                    Open Now · Reserve Your Table
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p className="copyright">
            © {new Date().getFullYear()} Mahesh Pavbhaji. All rights reserved. | Made with <FaHeart className="heart-icon" /> in Surat
          </p>
          <div className="footer-links-bottom">
            <a href="#" className="bottom-link">Privacy Policy</a>
            <span className="separator">|</span>
            <a href="#" className="bottom-link">Terms of Service</a>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <motion.button
        ref={topRef}
        onClick={scrollToTop}
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.9 }}
        className="back-to-top"
      >
        <FaArrowUp className="back-to-top-icon" />
      </motion.button>
    </motion.footer>
  );
};

export default Footer;
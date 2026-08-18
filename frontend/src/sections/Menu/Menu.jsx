import { motion } from "framer-motion";
import { FaFilm, FaBookOpen } from "react-icons/fa";
import "./Menu.css";

// Import the videos from assets
import cinematicVideo from "../../assets/Website_menu_animated_video_1080p_202608171244.mp4";
import interactiveVideo from "../../assets/Requesting_website_animated_menu…_1080p_202608171240.mp4";

const Menu = () => {
  return (
    <section id="menu" className="menu-section">
      <div className="menu-container">
        
        {/* Section Header */}
        <div className="menu-header">
          <span className="menu-subtitle">Delicious Offerings</span>
          <h2 className="menu-title">
            <span>Our </span>
            <span className="gradient-text">Signature Menu</span>
          </h2>
          <p className="menu-description">
            Experience our famous delicacies through a visual showcase
          </p>
        </div>

        {/* Interactive Flip First */}
        <div className="video-section-title">
          <FaBookOpen className="title-icon" /> Interactive Flip
        </div>
        <div className="menu-player-wrapper">
          <div className="video-container">
            <motion.video
              src={interactiveVideo}
              className="menu-video"
              autoPlay
              loop
              muted
              playsInline
              onClick={(e) => e.target.requestFullscreen && e.target.requestFullscreen()}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
            />
          </div>
        </div>

        {/* Cinematic Showcase Second */}
        <div className="video-section-title" style={{ marginTop: '5rem' }}>
          <FaFilm className="title-icon" /> Cinematic Showcase
        </div>
        <div className="menu-player-wrapper">
          <div className="video-container">
            <motion.video
              src={cinematicVideo}
              className="menu-video"
              autoPlay
              loop
              muted
              playsInline
              onClick={(e) => e.target.requestFullscreen && e.target.requestFullscreen()}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Menu;
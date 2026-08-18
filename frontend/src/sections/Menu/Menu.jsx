import { motion } from "framer-motion";
import "./Menu.css";

import menu1 from "../../assets/menu/menu_01.jpg.jpeg";
import menu2 from "../../assets/menu/menu_02.jpg.jpeg";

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
            Experience our famous delicacies
          </p>
        </div>

        <div className="menu-player-wrapper">
          <div className="image-container">
            <motion.img
              src={menu1}
              alt="Menu Page 1"
              className="menu-image"
              onClick={(e) => e.target.requestFullscreen && e.target.requestFullscreen()}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
            />
          </div>
        </div>

        <div className="menu-player-wrapper" style={{ marginTop: '2rem' }}>
          <div className="image-container">
            <motion.img
              src={menu2}
              alt="Menu Page 2"
              className="menu-image"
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
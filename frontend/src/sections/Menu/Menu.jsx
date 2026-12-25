import { motion } from "framer-motion";
import "./Menu.css";

import menu1 from "../../assets/menu/menu_01.webp";
import menu2 from "../../assets/menu/menu_02.webp";

const Menu = () => {
  return (
    <section id="menu" className="menu-section">
      <div className="menu-container">
        
        {/* Section Header */}
        <div className="menu-header">
          <motion.span 
            className="menu-subtitle"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Delicious Offerings
          </motion.span>
          <motion.h2 
            className="menu-title"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <span>Our </span>
            <span className="gradient-text">Signature Menu</span>
          </motion.h2>
          <motion.p 
            className="menu-description"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Experience our famous delicacies, crafted with passion since 1976.
          </motion.p>
        </div>

        <div className="menu-gallery">
          <motion.div
            className="menu-card"
            initial={{ opacity: 0, x: -50, rotateY: -15 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
            whileHover={{ scale: 1.02, rotateY: 5, zIndex: 10 }}
            onClick={(e) => {
              const img = e.currentTarget.querySelector('img');
              if (img.requestFullscreen) img.requestFullscreen();
            }}
          >
            <img
              src={menu1}
              alt="Menu Page 1"
              className="menu-image"
              width="1600"
              height="1131"
              loading="lazy"
            />
            <div className="menu-card-overlay">
              <span>View Fullscreen</span>
            </div>
          </motion.div>

          <motion.div
            className="menu-card"
            initial={{ opacity: 0, x: 50, rotateY: 15 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.4, delay: 0.2 }}
            whileHover={{ scale: 1.02, rotateY: -5, zIndex: 10 }}
            onClick={(e) => {
              const img = e.currentTarget.querySelector('img');
              if (img.requestFullscreen) img.requestFullscreen();
            }}
          >
            <img
              src={menu2}
              alt="Menu Page 2"
              className="menu-image"
              width="1600"
              height="1131"
              loading="lazy"
            />
            <div className="menu-card-overlay">
              <span>View Fullscreen</span>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Menu;
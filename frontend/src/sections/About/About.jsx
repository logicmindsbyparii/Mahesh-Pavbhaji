// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { FaUtensils, FaLeaf, FaAward, FaHeart } from "react-icons/fa";
import aboutImg from "../../assets/images/about-img.webp";
import aboutImg2 from "../../assets/images/about-img2.webp";
import "./About.css";

const About = () => {
  const timelineEvents = [
    {
      year: "1976",
      title: "Humble Beginnings",
      desc: "Sh. Mahesh Agarwal begins with a humble pav bhaji cart in front of the swimming pool with a passion for serving delicious, honest food.",
    },
    {
      year: "1995",
      title: "Community Spirit",
      desc: "During the plague, we stood with the community, proudly preparing and serving 2 lakh food packets to those in need.",
    },
    {
      year: "1996 - 2000",
      title: "Growth & Menus",
      desc: "Opened our Athwa outlet (1996), relocated to Bag Gate (1999), and expanded our menu with Dosa and Chinese in 2000.",
    },
    {
      year: "2013 - 2019",
      title: "Growing with Surat",
      desc: "Expanded across Rander (2013), Vesu (2016), Jahangirpura (2018), Varachha (2019), and soon after Katargam, Navsari, Pal, and Parvat Patiya.",
    },
    {
      year: "Today",
      title: "Carrying the Legacy",
      desc: "Yogesh Agarwal, Ravi, and Vishal lead the brand as co-founders, representing the second and third generations carrying forward the legacy.",
    }
  ];

  const promises = [
    {
      icon: <FaUtensils />,
      title: "Authentic Taste",
      desc: "Crafted from secret recipes and a closely guarded blend of 15+ roasted spices.",
      color: "red",
    },
    {
      icon: <FaLeaf />,
      title: "Quality Ingredients",
      desc: "100% vegetarian preparations made with fresh produce and premium Amul butter.",
      color: "green",
    },
    {
      icon: <FaAward />,
      title: "Generations of Experience",
      desc: "Culinary mastery and commitment to quality passed down through 50 years.",
      color: "yellow",
    },
    {
      icon: <FaHeart />,
      title: "A Legacy You Can Taste",
      desc: "Every plate is served with the same passion, warmth, and dedication as in 1976.",
      color: "blue",
    },
  ];

  const stats = [
    { number: "50+", label: "Years of Legacy", icon: "⭐" },
    { number: "80+", label: "Menu Dishes", icon: "🍽️" },
    { number: "500k+", label: "Happy Customers", icon: "😊" },
  ];

  return (
    <section id="about" className="about-section">
      <div className="about-container">
        
        {/* Section Header */}
        <div className="about-header">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="about-subtitle"
          >
            — SINCE 1976 —
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="about-title"
          >
            About <span className="gradient-text">Us</span>
          </motion.h2>
          <div className="title-underline" />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="about-main-desc"
          >
            From a Small Cart to a Legacy Loved by Generations
          </motion.p>
        </div>

        <div className="about-grid">
          {/* Left Column - Visuals */}
          <div className="about-images">
            <div className="images-grid">
              <div className="image-col">
                <motion.div
                  className="image-wrapper main-image"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <img
                    src={aboutImg}
                    alt="Mahesh Pavbhaji humble beginnings"
                    className="about-img"
                    loading="lazy"
                  />
                  <div className="image-overlay">
                    <span className="image-caption">Established 1976</span>
                  </div>
                  <div className="image-shine"></div>
                </motion.div>
                <motion.div 
                  className="experience-badge"
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  transition={{ type: "spring", stiffness: 400 }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                >
                  <p className="exp-number">50</p>
                  <p className="exp-text">Years of Legacy</p>
                  <div className="badge-shine"></div>
                </motion.div>
              </div>
              <div className="image-col mt-8">
                <motion.div
                  className="image-wrapper secondary-image"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <img
                    src={aboutImg2}
                    alt="Delicious Pav Bhaji"
                    className="about-img"
                    loading="lazy"
                  />
                  <div className="image-overlay">
                    <span className="image-caption">Generations of Love</span>
                  </div>
                  <div className="image-shine"></div>
                </motion.div>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="decor-circle top-left" />
            <div className="decor-circle bottom-right" />
          </div>

          {/* Right Column - Story Content */}
          <div className="about-content">
            <motion.h3 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="content-title"
            >
              Every great journey begins with a simple dream. <span className="title-wave">🔥</span>
            </motion.h3>
            
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="content-text"
            >
              In <span className="highlight">1976</span>, Mahesh Pav Bhaji began with a humble pav bhaji cart in front of the swimming pool, started by Sh. Mahesh Agarwal with a passion for serving delicious, honest food. What began as a small food cart soon became a name that generations of Surat came to love.
            </motion.p>
            
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="content-text"
            >
              Over the years, Mahesh Pav Bhaji grew with the same commitment to taste, quality, and customer love.
            </motion.p>

            {/* Stats Row */}
            <div className="stats-row">
              {stats.map((stat, index) => (
                <motion.div 
                  key={index} 
                  className="stat-item"
                  whileHover={{ y: -5, transition: { type: "spring", stiffness: 400 } }}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                >
                  <span className="stat-icon">{stat.icon}</span>
                  <span className="stat-number">{stat.number}</span>
                  <span className="stat-label">{stat.label}</span>
                  <div className="stat-glow"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Vertical Milestones Timeline */}
        <div className="timeline-section">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="timeline-heading"
          >
            Growing With Surat
          </motion.h3>
          <div className="timeline-container">
            <div className="timeline-line"></div>
            {timelineEvents.map((event, index) => (
              <motion.div 
                key={index} 
                className={`timeline-item ${index % 2 === 0 ? "odd" : "even"}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
              >
                <div className="timeline-dot"></div>
                <div className="timeline-card">
                  <span className="timeline-year">{event.year}</span>
                  <h4 className="timeline-title">{event.title}</h4>
                  <p className="timeline-desc">{event.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Family Legacy Section */}
        <div className="legacy-section">
          <div className="legacy-grid">
            <motion.div 
              className="legacy-quote-wrapper"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="legacy-quote-card">
                <span className="quote-mark open">“</span>
                <p className="quote-text">
                  From a Cart to a Legacy.<br />
                  From One Generation to Many Hearts.
                </p>
                <span className="quote-mark close">”</span>
              </div>
            </motion.div>

            <motion.div 
              className="legacy-content"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="legacy-title">More Than Food. It’s a Family Legacy.</h3>
              <p className="legacy-paragraph">
                At Mahesh Pav Bhaji, we believe food is not just about filling a plate — it’s about creating memories.
              </p>
              <p className="legacy-paragraph">
                From a cart to multiple restaurants, from one generation to the next, our journey has always been powered by the love of our customers.
              </p>
              <p className="legacy-paragraph">
                We continue to serve every plate with the same passion, warmth and dedication that started it all in 1976.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Our Promise Section */}
        <div className="promise-section">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="promise-header"
          >
            <h3 className="promise-section-title">Our Promise</h3>
            <div className="title-underline" />
          </motion.div>
          
          <div className="promise-grid">
            {promises.map((promise, index) => (
              <motion.div
                key={index}
                className={`promise-card ${promise.color}`}
                whileHover={{ 
                  y: -8, 
                  scale: 1.03,
                  boxShadow: "0 20px 30px rgba(0,0,0,0.15)",
                  transition: { type: "spring", stiffness: 400 }
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
              >
                <div className="promise-icon-wrapper">
                  <div className="promise-icon">{promise.icon}</div>
                  <div className="promise-icon-ring"></div>
                </div>
                <h4 className="promise-title">{promise.title}</h4>
                <p className="promise-desc">{promise.desc}</p>
                <div className="promise-shine"></div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Cinematic Sparks */}
        <div className="cinematic-sparks">
          <span className="spark"></span>
          <span className="spark"></span>
          <span className="spark"></span>
          <span className="spark"></span>
          <span className="spark"></span>
          <span className="spark"></span>
        </div>

      </div>
    </section>
  );
};

export default About;
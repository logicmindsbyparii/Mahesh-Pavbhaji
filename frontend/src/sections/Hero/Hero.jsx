import { useEffect, useRef, useState } from "react";
import { FaArrowRight, FaStar, FaUtensils, FaClock, FaLeaf, FaFire, FaPepperHot } from "react-icons/fa";
import { motion, useMotionValue, useSpring, useTransform, useScroll } from "framer-motion";
import Lottie from "lottie-react";
import logo from "../../assets/logos/mpr-logo2-nobg.svg";
import Magnetic from "../../components/MagneticEffect/Magnetic";
import "./Hero.css";

// Import your Lottie files (you'll need to add these)
import cookingAnimation from "../../assets/lottie/cooking-animation.json";
import floatingFood from "../../assets/lottie/floating-food.json";

const Hero = () => {
  const [hoveredElement, setHoveredElement] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  const heroRef = useRef(null);
  const logoRef = useRef(null);
  const lottieRef1 = useRef(null);
  const lottieRef2 = useRef(null);
  const lottieRef3 = useRef(null);

  // Mouse parallax effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { damping: 20, stiffness: 150 };
  const mouseXSpring = useSpring(mouseX, springConfig);
  const mouseYSpring = useSpring(mouseY, springConfig);

  const logoX = useTransform(mouseXSpring, [-0.5, 0.5], [-15, 15]);
  const logoY = useTransform(mouseYSpring, [-0.5, 0.5], [-15, 15]);

  // Scroll Parallax Effect
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const logoScrollY = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const bgOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const handleMouseMove = (e) => {
    const rect = heroRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  useEffect(() => {
    setIsVisible(true);
    
    // Play Lottie animations
    if (lottieRef1.current) {
      lottieRef1.current.play();
    }
    if (lottieRef2.current) {
      lottieRef2.current.play();
    }
    if (lottieRef3.current) {
      lottieRef3.current.play();
    }
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  };

  return (
    <section
      ref={heroRef}
      className="hero-section"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        mouseX.set(0);
        mouseY.set(0);
      }}
    >
      {/* Animated Background with Lottie */}
      <motion.div className="hero-bg" style={{ opacity: bgOpacity }}>
        <div className="gradient-overlay" />
        
        {/* Background Lottie Animations */}
        <div className="lottie-background lottie-left">
          <Lottie
            lottieRef={lottieRef1}
            animationData={floatingFood}
            loop={true}
            autoplay={true}
            style={{ width: '100%', height: '100%' }}
          />
        </div>
        
        {/* Floating particles */}
        <div className="particles">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${Math.random() * 10 + 10}s`
              }}
            />
          ))}
        </div>
      </motion.div>

      {/* Main Content */}
      <motion.div 
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
      >
        <div className="hero-content-wrapper">
          {/* Two Column Layout */}
          <div className="hero-grid">
            {/* Left Column - Text */}
            <motion.div 
              className="hero-text-column"
              variants={itemVariants}
              style={{ y: textY }}
            >
              {/* Badge with Lottie */}
              <motion.div 
                className="hero-badge"
                whileHover={{ scale: 1.05 }}
                onMouseEnter={() => setHoveredElement('badge')}
                onMouseLeave={() => setHoveredElement(null)}
              >
                <div className="badge-lottie">
                  <Lottie
                    animationData={cookingAnimation}
                    loop={true}
                    autoplay={true}
                    style={{ width: '30px', height: '30px' }}
                  />
                </div>
                <span>Authentic Indian Restaurant</span>
              </motion.div>

              {/* Title with restaurant focus */}
              <motion.h1 
                className="hero-title"
                variants={itemVariants}
              >
                <span className="title-line">
                  Authentic 
                  <span className="gradient-text"> Pav Bhaji, Dosa</span>
                </span>
                <span className="title-line">Manchurian & Pizza</span>
              </motion.h1>

              {/* Description with specialties */}
              <motion.div 
                className="hero-description-wrapper"
                variants={itemVariants}
                onMouseEnter={() => setHoveredElement('description')}
                onMouseLeave={() => setHoveredElement(null)}
              >
                <p className={`hero-description ${hoveredElement === 'description' ? 'hovered' : ''}`}>
                  Experience the finest flavors of India with our signature Pav Bhaji, 
                  crispy Dosas, spicy Manchurian, and wood-fired Pizzas.
                </p>

                {/* Signature Dishes */}
                <div className="signature-dishes">
                  <motion.div 
                    className="dish-item"
                    whileHover={{ y: -2 }}
                  >
                    <FaFire className="dish-icon spicy" />
                    <span>Pav Bhaji</span>
                  </motion.div>
                  <motion.div 
                    className="dish-item"
                    whileHover={{ y: -2 }}
                  >
                    <FaPepperHot className="dish-icon hot" />
                    <span>Manchurian</span>
                  </motion.div>
                  <motion.div 
                    className="dish-item"
                    whileHover={{ y: -2 }}
                  >
                    <FaUtensils className="dish-icon" />
                    <span>Dosa</span>
                  </motion.div>
                  <motion.div 
                    className="dish-item"
                    whileHover={{ y: -2 }}
                  >
                    <FaLeaf className="dish-icon fresh" />
                    <span>Pizza</span>
                  </motion.div>
                </div>
              </motion.div>

              {/* Button with restaurant CTA */}
              <motion.div 
                className="hero-button-wrapper"
                variants={itemVariants}
              >
                <Magnetic>
                  <motion.a
                    href="#menu"
                    className={`btn primary ${hoveredElement === 'button' ? 'hovered' : ''}`}
                    onMouseEnter={() => setHoveredElement('button')}
                    onMouseLeave={() => setHoveredElement(null)}
                    whileHover={{ 
                      scale: 1.05,
                      boxShadow: "0 20px 30px rgba(239, 68, 68, 0.3)"
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>View Full Menu</span>
                    <motion.span
                      animate={{ x: hoveredElement === 'button' ? 5 : 0 }}
                    >
                      <FaArrowRight className="btn-icon" />
                    </motion.span>
                  </motion.a>
                </Magnetic>

                {/* Rating Badge */}
                <motion.div 
                  className="rating-badge"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className="star filled" />
                    ))}
                  </div>
                  <span className="rating-text">4.9 (10k+ happy customers)</span>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Right Column - Large Logo with Lottie and Parallax */}
            <motion.div 
              ref={logoRef}
              className="hero-logo-column"
              style={{
                x: logoX,
                y: useTransform(scrollYProgress, [0, 1], [0, 300]),
              }}
              onMouseEnter={() => setHoveredElement('logo')}
              onMouseLeave={() => setHoveredElement(null)}
              variants={itemVariants}
            >
              <div className="logo-container">
                {/* Main Logo */}
                <motion.div 
                  className="logo-wrapper"
                  animate={{
                    scale: hoveredElement === 'logo' ? 1.02 : 1,
                  }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <img
                    src={logo}
                    alt="Mahesh Pav Bhaji"
                    className="logo-image"
                  />
                </motion.div>

                {/* Surrounding Lottie Animations */}
                <div className="lottie-circle lottie-top-right">
                  <Lottie
                    lottieRef={lottieRef3}
                    animationData={cookingAnimation}
                    loop={true}
                    autoplay={true}
                    style={{ width: '80px', height: '80px' }}
                  />
                </div>

                {/* Decorative elements */}
                <div className="logo-decoration">
                  <div className="decoration-circle"></div>
                  <div className="decoration-circle delayed"></div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
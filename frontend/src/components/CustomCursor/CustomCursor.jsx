import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import "./CustomCursor.css";

const CustomCursor = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [hoverText, setHoverText] = useState("");

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth out the mouse movement using springs
  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e) => {
      // Check if hovering over clickable elements or specific data attributes
      const target = e.target;
      if (
        target.closest("a") || 
        target.closest("button") || 
        target.closest(".magnetic-btn") ||
        target.closest(".menu-item-card")
      ) {
        setIsHovered(true);
        if (target.closest(".menu-item-card")) {
          setHoverText("Yum!");
        } else {
          setHoverText("");
        }
      } else {
        setIsHovered(false);
        setHoverText("");
      }
    };

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseover", handleMouseOver);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="custom-cursor"
      style={{
        x: cursorX,
        y: cursorY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        width: isHovered ? (hoverText ? 80 : 60) : 32,
        height: isHovered ? (hoverText ? 80 : 60) : 32,
        backgroundColor: isHovered ? "#dc2626" : "rgba(220, 38, 38, 0.1)",
        border: isHovered ? "none" : "2px solid #dc2626",
        backdropFilter: isHovered ? "none" : "blur(2px)",
        mixBlendMode: "normal"
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {isHovered && hoverText && (
        <motion.span 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="cursor-text"
        >
          {hoverText}
        </motion.span>
      )}
    </motion.div>
  );
};

export default CustomCursor;

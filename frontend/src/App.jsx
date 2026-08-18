import { useEffect } from "react";
import Home from "./pages/Home";
import CustomCursor from "./components/CustomCursor/CustomCursor";
import Lenis from "lenis";
import "./styles/global.css";

function App() {
  useEffect(() => {
    // Initialize Lenis for smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Preload critical images
    const preloadImages = [
      "/src/assets/images/hero-bg.jpg",
      "/src/assets/logos/mpr-logo.jpg",
    ];

    preloadImages.forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <CustomCursor />
      <Home />
    </>
  );
}

export default App;
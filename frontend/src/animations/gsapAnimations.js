import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Section entrance animations
export const sectionEntrance = (sectionRef, titleRef, elementsRef, delay = 0) => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: sectionRef,
      start: "top 80%",
      end: "bottom 20%",
      toggleActions: "play none none reverse"
    },
    delay
  });

  tl.from(titleRef, { y: 50, opacity: 0, duration: 0.8 });
  
  if (elementsRef) {
    tl.from(elementsRef, { 
      y: 30, 
      opacity: 0, 
      stagger: 0.15, 
      duration: 0.6 
    }, "-=0.4");
  }

  return tl;
};

// Floating animation for elements
export const floatingAnimation = (element, speed = 2, distance = 12) => {
  return gsap.to(element, {
    y: -distance,
    duration: speed,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });
};

// Parallax effect
export const parallaxEffect = (element, speed = 0.5) => {
  return gsap.to(element, {
    scrollTrigger: {
      trigger: element,
      start: "top bottom",
      end: "bottom top",
      scrub: 1
    },
    y: speed * 100,
    opacity: 0.8
  });
};

// Text reveal animation
export const textReveal = (element, delay = 0) => {
  return gsap.from(element, {
    scrollTrigger: {
      trigger: element,
      start: "top 90%",
      end: "bottom 20%",
      toggleActions: "play none none reverse"
    },
    y: 50,
    opacity: 0,
    duration: 1,
    delay
  });
};
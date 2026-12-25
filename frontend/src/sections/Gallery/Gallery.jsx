import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./Gallery.css";

// Import images directly
import imgPavBhaji from "../../assets/images/menu/pav_bhaji.webp";
import imgDosa from "../../assets/images/menu/dosa.webp";
import imgChinese from "../../assets/images/menu/chinese.webp";
import imgPizza from "../../assets/images/menu/pizza.webp";
import imgChaat from "../../assets/images/menu/chaat.webp";

import interior1 from "../../assets/gallery/interior-1.webp";
import interior2 from "../../assets/gallery/interior-2.webp";
import interior3 from "../../assets/gallery/interior-3.webp";

import event1 from "../../assets/gallery/event-1.webp";
import event2 from "../../assets/gallery/event-2.webp";
import event3 from "../../assets/gallery/event-3.webp";

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const sectionRef = useRef(null);

  const categories = [
    { id: "all", name: "All" },
    { id: "food", name: "Food" },
    { id: "interior", name: "Interior" },
    { id: "events", name: "Events" },
  ];

  const galleryImages = [
    // Food Category
    { id: 1, src: imgPavBhaji, title: "Signature Pav Bhaji", category: "food", description: "Our famous butter pav bhaji" },
    { id: 2, src: imgDosa, title: "Crispy Masala Dosa", category: "food", description: "Served with sambar & chutney" },
    { id: 3, src: imgChinese, title: "Indo-Chinese Delights", category: "food", description: "Hakka Noodles & Manchurian" },
    { id: 4, src: imgPizza, title: "Farm House Pizza", category: "food", description: "Loaded with fresh veggies & cheese" },
    { id: 5, src: imgChaat, title: "Indian Chaat", category: "food", description: "Spicy & sweet street food favorites" },
    
    // Interior Category
    { id: 6, src: interior1, title: "Dining Area", category: "interior", description: "Cozy family seating in Surat" },
    { id: 7, src: interior2, title: "Modern Decor", category: "interior", description: "Contemporary aesthetic design" },
    { id: 8, src: interior3, title: "Private Dining", category: "interior", description: "For special occasions and dates" },
    
    // Events Category
    { id: 9, src: event1, title: "Birthday Party", category: "events", description: "Celebrations made special" },
    { id: 10, src: event2, title: "Family Gathering", category: "events", description: "Quality time with loved ones" },
    { id: 11, src: event3, title: "Corporate Event", category: "events", description: "Business lunches & dinners" },
  ];

  const filteredImages = activeFilter === "all" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeFilter);

  const currentIndex = selectedImage 
    ? galleryImages.findIndex(img => img.id === selectedImage.id) 
    : -1;

  const handlePrevious = (e) => {
    e.stopPropagation();
    if (currentIndex > 0) {
      setSelectedImage(galleryImages[currentIndex - 1]);
    }
  };

  const handleNext = (e) => {
    e.stopPropagation();
    if (currentIndex < galleryImages.length - 1) {
      setSelectedImage(galleryImages[currentIndex + 1]);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') setSelectedImage(null);
    if (e.key === 'ArrowLeft') handlePrevious(e);
    if (e.key === 'ArrowRight') handleNext(e);
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 200 }
    }
  };

  return (
    <section ref={sectionRef} id="gallery" className="gallery-section">
      <div className="gallery-container">
        
        {/* Section Header */}
        <motion.div 
          className="gallery-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="gallery-subtitle">Visual Journey</span>
          <h2 className="gallery-title">
            <span>Our </span>
            <span className="gradient-text">Gallery</span>
          </h2>
          <p className="gallery-description">
            A glimpse into our delicious world and beautiful space
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div 
          className="gallery-filters"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`filter-btn ${activeFilter === cat.id ? 'active' : ''}`}
            >
              {cat.name}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            className="gallery-grid"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0 }}
          >
            {filteredImages.map((image) => (
              <motion.div
                key={image.id}
                variants={itemVariants}
                layout
                onClick={() => setSelectedImage(image)}
                className="gallery-item"
              >
                <div className="gallery-item-inner">
                  <img
                    src={image.src}
                    alt={image.title}
                    className="gallery-image"
                    loading="lazy"
                  />
                  <div className="gallery-overlay">
                    <h3 className="gallery-item-title">{image.title}</h3>
                    <p className="gallery-item-desc">{image.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox-overlay"
            onClick={() => setSelectedImage(null)}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="lightbox-close"
            >
              <FaTimes />
            </button>

            {currentIndex > 0 && (
              <button
                onClick={handlePrevious}
                className="lightbox-nav lightbox-prev"
              >
                <FaChevronLeft />
              </button>
            )}

            {currentIndex < galleryImages.length - 1 && (
              <button
                onClick={handleNext}
                className="lightbox-nav lightbox-next"
              >
                <FaChevronRight />
              </button>
            )}

            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 20 }}
              className="lightbox-content"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="lightbox-image"
              />
              <div className="lightbox-caption">
                <h3>{selectedImage.title}</h3>
                <p>{selectedImage.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
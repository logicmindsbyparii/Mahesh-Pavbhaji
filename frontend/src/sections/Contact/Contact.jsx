import { useRef, useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { 
  FaPhoneAlt, FaWhatsapp, 
  FaInstagram, FaFacebook, FaTwitter, 
  FaMapMarkerAlt
} from "react-icons/fa";
import "./Contact.css";

const WHATSAPP_NUMBER = "919825112831";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState("idle"); // idle, success

  const sectionRef = useRef(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // No backend: open WhatsApp with the enquiry pre-filled for the customer to send
    const lines = [
      "Hi! I have an enquiry from the Mahesh Pavbhaji website.",
      `Name: ${formData.name.trim()}`,
      formData.phone.trim() && `Phone: ${formData.phone.trim()}`,
      `Message: ${formData.message.trim()}`,
    ].filter(Boolean);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;

    const popup = window.open(url, "_blank");
    if (popup) {
      popup.opener = null;
    } else {
      // Popup blocked: open in the same tab instead
      window.location.href = url;
    }

    setFormStatus("success");
    setTimeout(() => setFormStatus("idle"), 5000);
  };

  const contactInfo = [
    { icon: <FaMapMarkerAlt />, title: "Address", content: "Shop No. 36, Four Point Complex", sub: "VIP Road, Vesu, Surat - 395007", bg: "red" },
    { icon: <FaPhoneAlt />, title: "Call Us", content: "+91 98251 12831", sub: "11:00 AM - 11:00 PM", bg: "blue" },
    { icon: <FaWhatsapp />, title: "WhatsApp", content: "+91 98251 12831", sub: "Order via WhatsApp", bg: "green" },
  ];

  const socialLinks = [
    { icon: <FaInstagram />, href: "#", color: "instagram" },
    { icon: <FaFacebook />, href: "https://www.facebook.com/maheshpavbhajiadajan/", color: "facebook", target: "_blank", rel: "noopener noreferrer" },
    { icon: <FaTwitter />, href: "#", color: "twitter" },
  ];

  // Animation variants
  const headerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.1, duration: 0.5 }
    })
  };

  const formVariants = {
    hidden: { opacity: 0, x: 30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, delay: 0.3 }
    }
  };

  return (
    <section ref={sectionRef} id="contact" className="contact-section">
      <div className="contact-container">
        
        {/* Section Header */}
        <motion.div 
          className="contact-header"
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="contact-subtitle">Get In Touch</span>
          <h2 className="contact-title">
            <span>Contact </span>
            <span className="gradient-text">Us</span>
          </h2>
          <p className="contact-description">
            We'd love to hear from you. Drop us a message or visit us anytime!
          </p>
        </motion.div>

        <div className="contact-grid">
          {/* Left Column - Contact Info */}
          <div className="contact-info">
            {/* Info Cards */}
            <div className="info-grid">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  custom={index}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  whileHover={{ y: -5, scale: 1.02, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.08)" }}
                  className="info-card"
                >
                  <div className={`info-icon-wrapper ${info.bg}`}>{info.icon}</div>
                  <h3 className="info-title">{info.title}</h3>
                  <p className="info-content">{info.content}</p>
                  {info.sub && <p className="info-sub">{info.sub}</p>}
                </motion.div>
              ))}
            </div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              whileHover={{ scale: 1.02 }}
              className="map-container"
            >
              <iframe
                src="https://maps.google.com/maps?q=Mahesh%20Pav%20Bhaji,%20Vesu,%20Surat&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="250"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                title="Mahesh Pavbhaji Location"
                className="map-iframe"
              />
            </motion.div>

            {/* Social Links */}
            <motion.div 
              className="social-links"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target={social.target || "_self"}
                  rel={social.rel || ""}
                  whileHover={{ y: -3, scale: 1.1 }}
                  className={`social-link ${social.color}`}
                >
                  {social.icon}
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Right Column - Contact Form */}
          <motion.div
            variants={formVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="contact-form"
          >
            <h3 className="form-title">Send us a Message</h3>
            <p className="form-subtitle">
              We'll get back to you within 24 hours
            </p>

            <form onSubmit={handleSubmit} className="form-fields">
              <div className="form-group">
                <label className="form-label">Your Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="+91 98251 12831"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="form-textarea"
                  placeholder="Your message here..."
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`submit-btn ${formStatus}`}
              >
                {formStatus === "success" ? (
                  <>
                    <FaWhatsapp /> Press send in WhatsApp
                  </>
                ) : (
                  <>
                    <FaWhatsapp /> Send on WhatsApp
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
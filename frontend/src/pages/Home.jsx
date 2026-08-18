import Navbar from "../components/Navbar/Navbar";
import Hero from "../sections/Hero/Hero";
import About from "../sections/About/About";
import Menu from "../sections/Menu/Menu";
import Gallery from "../sections/Gallery/Gallery";
// import Testimonials from "../sections/Testimonials/Testimonials";
import Contact from "../sections/Contact/Contact";
import Footer from "../components/Footer/Footer";
import FloatingButtons from "../components/FloatingButtons/FloatingButtons";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Menu />
      {/* <Gallery /> */}
      {/* <Testimonials /> */}
      <Contact />
      <Footer />
      <FloatingButtons />
    </>
  );
};

export default Home;
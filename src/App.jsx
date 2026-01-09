import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';
import Hero from './sections/Hero';
import TechStack from './sections/TechStack';
import Projects from './sections/Projects';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

function App() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-dark-900 text-white overflow-x-hidden"
    >
      <ScrollProgress />
      <Navbar />
      
      <main>
        <Hero />
        <TechStack />
        <Projects />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </motion.div>
  );
}

export default App;

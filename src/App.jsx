import React from 'react';
import './styles/global.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import SafeSpace from './components/SafeSpace';
import WellnessExperience from './components/WellnessExperience';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import Booking from './components/Booking';
import Footer from './components//Footer';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <SafeSpace />
        <WellnessExperience />
        <Testimonials />
        <Blog />
        <Booking />
      </main>
      <Footer />
    </div>
  );
}

export default App;
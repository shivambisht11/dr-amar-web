import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import AboutDoctor from '../components/AboutDoctor';
import Services from '../components/Services';
import ClinicInfo from '../components/ClinicInfo';
import Reviews from '../components/Reviews';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import WhatsAppFloat from '../components/WhatsAppFloat';

const Home = () => {
    return (
        <div className="font-sans text-dark bg-secondary w-full overflow-x-hidden">
            <Navbar />
            <Hero />
            <AboutDoctor />
            <Services />
            <ClinicInfo />
            <Reviews />
            <Contact />
            <Footer />
            <WhatsAppFloat />
        </div>
    );
};

export default Home;

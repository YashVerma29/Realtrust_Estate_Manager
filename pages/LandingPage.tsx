import React from 'react';
import Navbar from '../components/UI/Navbar';
import Footer from '../components/UI/Footer';
import Hero from '../components/Landing/Hero';
import Projects from '../components/Landing/Projects';
import Testimonials from '../components/Landing/Testimonials';
import { CheckCircle, Shield, Award } from 'lucide-react';

// About section component specifically for this page
const AboutSection = () => (
  <section className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-primary font-semibold uppercase tracking-wide">About Us</h2>
        <p className="mt-4 max-w-2xl text-lg text-gray-500 mx-auto">
          Fifteen years of experience in real estate, excellent customer service and a commitment to work hard, listen and follow through.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
        <div className="flex flex-col items-center">
            <div className="bg-blue-50 p-4 rounded-full mb-4">
                <CheckCircle className="h-8 w-8 text-secondary" />
            </div>
            <h4 className="font-bold text-lg mb-2">Potential ROI</h4>
            <p className="text-gray-500 text-sm">Whether you're looking to sell or buy, we ensure your investment yields high returns.</p>
        </div>
        <div className="flex flex-col items-center">
             <div className="bg-blue-50 p-4 rounded-full mb-4">
                <Shield className="h-8 w-8 text-secondary" />
            </div>
            <h4 className="font-bold text-lg mb-2">Design</h4>
            <p className="text-gray-500 text-sm">Our properties are designed by award-winning architects focusing on modern aesthetics.</p>
        </div>
        <div className="flex flex-col items-center">
             <div className="bg-blue-50 p-4 rounded-full mb-4">
                <Award className="h-8 w-8 text-secondary" />
            </div>
            <h4 className="font-bold text-lg mb-2">Marketing</h4>
            <p className="text-gray-500 text-sm">Using high-end photography and strategies to market homes to the right audience.</p>
        </div>
      </div>
      
      <div className="mt-16 flex flex-col md:flex-row items-center gap-12">
        <div className="w-full md:w-1/2">
             <div className="grid grid-cols-2 gap-4">
                <img src="https://picsum.photos/id/111/300/400" className="rounded-lg shadow-lg transform translate-y-8" alt="Office" />
                <img src="https://picsum.photos/id/112/300/400" className="rounded-lg shadow-lg" alt="Meeting" />
             </div>
        </div>
        <div className="w-full md:w-1/2">
             <h3 className="text-2xl font-bold text-secondary mb-4">Not Your Average Realtor</h3>
             <p className="text-gray-600 mb-6">
                Real estate is a powerful thing. Where you live becomes the center of your universe: your "home base" and a place where memories are made. Even an investment property can have a profound effect on your life's story.
             </p>
             <button className="text-primary font-semibold hover:text-orange-600 flex items-center">
                Learn More <span className="ml-2">→</span>
             </button>
        </div>
      </div>
    </div>
  </section>
);

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <Hero />
      <AboutSection />
      <Projects />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default LandingPage;
import React from 'react';
import { Link } from 'react-router-dom';
import Newsletter from '../Landing/Newsletter';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary pt-16">
      {/* Newsletter Section Integrated in Footer Top */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 mb-12 relative z-10">
        <Newsletter />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 text-white">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center">
              RealTrust
            </h3>
            <p className="text-gray-300 text-sm">
              We provide the best real estate solutions tailored to your needs. 
              Trust us to build your future.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-primary">Home</a></li>
              <li><a href="#projects" className="hover:text-primary">Projects</a></li>
              <li><a href="#testimonials" className="hover:text-primary">Testimonials</a></li>
              <li><Link to="/admin" className="hover:text-primary">Admin Panel</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>123 Business Ave, Suite 100</li>
              <li>New York, NY 10012</li>
              <li>contact@realtrust.com</li>
              <li>+1 (555) 123-4567</li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-primary"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="text-gray-300 hover:text-primary"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="text-gray-300 hover:text-primary"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="text-gray-300 hover:text-primary"><Linkedin className="h-5 w-5" /></a>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} RealTrust. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
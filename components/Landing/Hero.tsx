import React, { useState } from 'react';
import { dataService } from '../../services/dataService';

const Hero: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    city: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await dataService.submitContact(formData);
      setSuccess(true);
      setFormData({ fullName: '', email: '', mobile: '', city: '' });
      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="relative bg-gray-50 overflow-hidden min-h-[600px] flex items-center" id="home">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          className="w-full h-full object-cover"
          src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80"
          alt="Modern Architecture"
        />
        <div className="absolute inset-0 bg-slate-900 bg-opacity-40"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative w-full pt-16 pb-16">
        <div className="flex flex-col md:flex-row items-center justify-between">
          
          {/* Text Content */}
          <div className="text-white md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
              Consultation,<br />
              Design,<br />
              & Marketing
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-lg">
              We help you find the perfect home with expert guidance and premium listings designed for modern living.
            </p>
          </div>

          {/* Contact Form Card */}
          <div className="w-full md:w-96 bg-secondary bg-opacity-95 p-6 rounded-lg shadow-xl" id="contact">
            <div className="text-center mb-6">
              <h3 className="text-white text-xl font-bold">Get a Free Consultation</h3>
            </div>
            
            {success ? (
               <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-4" role="alert">
                  <span className="block sm:inline">Request Sent! We will call you soon.</span>
               </div>
            ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded bg-slate-600 border border-slate-500 text-white placeholder-gray-300 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter Email Address"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded bg-slate-600 border border-slate-500 text-white placeholder-gray-300 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <input
                  type="tel"
                  name="mobile"
                  placeholder="Mobile Number"
                  required
                  value={formData.mobile}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded bg-slate-600 border border-slate-500 text-white placeholder-gray-300 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <input
                  type="text"
                  name="city"
                  placeholder="Area, City"
                  required
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded bg-slate-600 border border-slate-500 text-white placeholder-gray-300 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary hover:bg-orange-600 text-white font-bold py-2 px-4 rounded transition-colors disabled:opacity-70"
              >
                {loading ? 'Sending...' : 'Get Quick Quote'}
              </button>
            </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
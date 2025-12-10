import React, { useState } from 'react';
import { dataService } from '../../services/dataService';

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    try {
      await dataService.subscribeEmail(email);
      setMessage('Subscribed successfully!');
      setEmail('');
    } catch (err) {
      setMessage('Something went wrong.');
    } finally {
      setLoading(false);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  return (
    <div className="bg-blue-500 rounded-lg shadow-xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between">
      <div className="mb-6 md:mb-0 text-white md:w-1/2">
        <h3 className="text-2xl font-bold mb-2">Subscribe to our Newsletter</h3>
        <p className="text-blue-100">Get the latest updates and offers directly in your inbox.</p>
      </div>
      <div className="w-full md:w-1/2">
        <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            placeholder="Enter Email Address"
            className="flex-grow px-4 py-3 rounded text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-300"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-white text-blue-600 font-bold px-6 py-3 rounded hover:bg-gray-100 transition-colors"
          >
            {loading ? '...' : 'Subscribe'}
          </button>
        </form>
        {message && <p className="text-white mt-2 text-sm">{message}</p>}
      </div>
    </div>
  );
};

export default Newsletter;
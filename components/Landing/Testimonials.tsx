import React, { useEffect, useState } from 'react';
import { Client } from '../../types';
import { dataService } from '../../services/dataService';

const Testimonials: React.FC = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const data = await dataService.getClients();
        setClients(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchClients();
  }, []);

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Happy Clients
          </h2>
          <div className="mt-4 w-16 h-1 bg-primary mx-auto rounded"></div>
        </div>

        {loading ? (
          <div className="text-center py-10">Loading testimonials...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {clients.map((client) => (
              <div key={client.id} className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col items-center text-center">
                  <img
                    className="h-20 w-20 rounded-full object-cover border-4 border-gray-50 mb-4"
                    src={client.imageUrl}
                    alt={client.name}
                  />
                  <p className="text-gray-600 italic mb-6 text-sm">
                    "{client.description}"
                  </p>
                  <h4 className="text-primary font-bold text-lg">{client.name}</h4>
                  <p className="text-gray-400 text-xs uppercase tracking-wide font-semibold mt-1">
                    {client.designation}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Testimonials;
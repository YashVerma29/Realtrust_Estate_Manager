import React, { useState, useEffect } from 'react';
import { useAuth } from '../services/authContext';
import { useNavigate } from 'react-router-dom';
import { dataService } from '../services/dataService';
import { Project, Client, ContactSubmission, Subscriber } from '../types';
import { LayoutDashboard, Users, MessageSquare, Mail, Plus, Trash2, LogOut } from 'lucide-react';

const AdminPanel: React.FC = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'projects' | 'clients' | 'contacts' | 'subscribers'>('projects');
  
  // Data State
  const [projects, setProjects] = useState<Project[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [contacts, setContacts] = useState<ContactSubmission[]>([]);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [loading, setLoading] = useState(false);

  // Form State for Projects
  const [newProject, setNewProject] = useState({ name: '', description: '', imageUrl: '' });
  
  // Form State for Clients
  const [newClient, setNewClient] = useState({ name: '', designation: '', description: '', imageUrl: '' });

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    if (activeTab === 'projects') setProjects(await dataService.getProjects());
    if (activeTab === 'clients') setClients(await dataService.getClients());
    if (activeTab === 'contacts') setContacts(await dataService.getContacts());
    if (activeTab === 'subscribers') setSubscribers(await dataService.getSubscribers());
    setLoading(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    await dataService.addProject(newProject);
    setNewProject({ name: '', description: '', imageUrl: '' });
    fetchData();
  };

  const handleDeleteProject = async (id: string) => {
    await dataService.deleteProject(id);
    fetchData();
  };

  const handleAddClient = async (e: React.FormEvent) => {
    e.preventDefault();
    await dataService.addClient(newClient);
    setNewClient({ name: '', designation: '', description: '', imageUrl: '' });
    fetchData();
  };

  const handleDeleteClient = async (id: string) => {
    await dataService.deleteClient(id);
    fetchData();
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="bg-secondary text-white w-full md:w-64 flex-shrink-0">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-primary">Admin Panel</h1>
          <p className="text-gray-400 text-sm mt-1">Manage your website</p>
        </div>
        <nav className="mt-6">
          <button
            onClick={() => setActiveTab('projects')}
            className={`w-full flex items-center px-6 py-3 hover:bg-slate-700 transition-colors ${activeTab === 'projects' ? 'bg-slate-700 border-r-4 border-primary' : ''}`}
          >
            <LayoutDashboard className="h-5 w-5 mr-3" /> Projects
          </button>
          <button
            onClick={() => setActiveTab('clients')}
            className={`w-full flex items-center px-6 py-3 hover:bg-slate-700 transition-colors ${activeTab === 'clients' ? 'bg-slate-700 border-r-4 border-primary' : ''}`}
          >
            <Users className="h-5 w-5 mr-3" /> Clients
          </button>
          <button
            onClick={() => setActiveTab('contacts')}
            className={`w-full flex items-center px-6 py-3 hover:bg-slate-700 transition-colors ${activeTab === 'contacts' ? 'bg-slate-700 border-r-4 border-primary' : ''}`}
          >
            <MessageSquare className="h-5 w-5 mr-3" /> Form Details
          </button>
          <button
            onClick={() => setActiveTab('subscribers')}
            className={`w-full flex items-center px-6 py-3 hover:bg-slate-700 transition-colors ${activeTab === 'subscribers' ? 'bg-slate-700 border-r-4 border-primary' : ''}`}
          >
            <Mail className="h-5 w-5 mr-3" /> Subscribers
          </button>
        </nav>
        <div className="absolute bottom-0 w-full md:w-64 p-4">
          <button onClick={handleLogout} className="flex items-center text-gray-400 hover:text-white transition-colors">
            <LogOut className="h-5 w-5 mr-2" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 capitalize">
            {activeTab === 'contacts' ? 'Contact Form Details' : activeTab === 'subscribers' ? 'Subscribed Emails' : `${activeTab} Management`}
          </h2>
          <button onClick={() => navigate('/')} className="text-primary hover:underline">
             View Live Site
          </button>
        </header>

        {/* PROJECTS TAB */}
        {activeTab === 'projects' && (
          <div>
            <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
              <h3 className="text-lg font-bold mb-4">Add New Project</h3>
              <form onSubmit={handleAddProject} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  placeholder="Project Name"
                  className="border p-2 rounded"
                  value={newProject.name}
                  onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                  required
                />
                <input
                  placeholder="Image URL (e.g. https://picsum.photos/450/350)"
                  className="border p-2 rounded"
                  value={newProject.imageUrl}
                  onChange={(e) => setNewProject({ ...newProject, imageUrl: e.target.value })}
                  required
                />
                <textarea
                  placeholder="Project Description"
                  className="border p-2 rounded md:col-span-2"
                  value={newProject.description}
                  onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                  required
                />
                <div className="md:col-span-2">
                  <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded flex items-center hover:bg-green-700">
                    <Plus className="h-4 w-4 mr-2" /> Add Project
                  </button>
                </div>
              </form>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map(p => (
                <div key={p.id} className="bg-white rounded shadow overflow-hidden relative group">
                  <img src={p.imageUrl} alt={p.name} className="h-48 w-full object-cover" />
                  <div className="p-4">
                    <h4 className="font-bold">{p.name}</h4>
                    <p className="text-sm text-gray-600 truncate">{p.description}</p>
                    <button 
                        onClick={() => handleDeleteProject(p.id)}
                        className="mt-3 text-red-500 hover:text-red-700 flex items-center text-sm"
                    >
                        <Trash2 className="h-4 w-4 mr-1" /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CLIENTS TAB */}
        {activeTab === 'clients' && (
          <div>
            <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
              <h3 className="text-lg font-bold mb-4">Add New Client</h3>
              <form onSubmit={handleAddClient} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  placeholder="Client Name"
                  className="border p-2 rounded"
                  value={newClient.name}
                  onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
                  required
                />
                <input
                  placeholder="Designation (e.g. CEO, Designer)"
                  className="border p-2 rounded"
                  value={newClient.designation}
                  onChange={(e) => setNewClient({ ...newClient, designation: e.target.value })}
                  required
                />
                 <input
                  placeholder="Image URL"
                  className="border p-2 rounded md:col-span-2"
                  value={newClient.imageUrl}
                  onChange={(e) => setNewClient({ ...newClient, imageUrl: e.target.value })}
                  required
                />
                <textarea
                  placeholder="Testimonial / Description"
                  className="border p-2 rounded md:col-span-2"
                  value={newClient.description}
                  onChange={(e) => setNewClient({ ...newClient, description: e.target.value })}
                  required
                />
                <div className="md:col-span-2">
                  <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded flex items-center hover:bg-green-700">
                    <Plus className="h-4 w-4 mr-2" /> Add Client
                  </button>
                </div>
              </form>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {clients.map(c => (
                <div key={c.id} className="bg-white rounded shadow p-6 flex flex-col items-center text-center relative">
                   <img src={c.imageUrl} alt={c.name} className="h-16 w-16 rounded-full object-cover mb-4" />
                   <h4 className="font-bold">{c.name}</h4>
                   <p className="text-xs uppercase text-primary font-semibold">{c.designation}</p>
                   <p className="text-sm text-gray-500 mt-2 italic">"{c.description}"</p>
                   <button 
                        onClick={() => handleDeleteClient(c.id)}
                        className="mt-4 text-red-500 hover:text-red-700 flex items-center text-sm"
                    >
                        <Trash2 className="h-4 w-4 mr-1" /> Remove
                    </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CONTACTS TAB */}
        {activeTab === 'contacts' && (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mobile</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">City</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {contacts.length === 0 ? (
                    <tr><td colSpan={5} className="px-6 py-4 text-center text-gray-500">No messages yet.</td></tr>
                ) : (
                    contacts.map((contact) => (
                    <tr key={contact.id}>
                        <td className="px-6 py-4 whitespace-nowrap">{contact.fullName}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{contact.email}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{contact.mobile}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{contact.city}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-gray-500 text-sm">{new Date(contact.submittedAt).toLocaleDateString()}</td>
                    </tr>
                    ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* SUBSCRIBERS TAB */}
        {activeTab === 'subscribers' && (
           <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email Address</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subscribed Date</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                 {subscribers.length === 0 ? (
                    <tr><td colSpan={2} className="px-6 py-4 text-center text-gray-500">No subscribers yet.</td></tr>
                ) : (
                    subscribers.map((sub) => (
                    <tr key={sub.id}>
                        <td className="px-6 py-4 whitespace-nowrap text-blue-600 font-medium">{sub.email}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-gray-500">{new Date(sub.subscribedAt).toLocaleDateString()}</td>
                    </tr>
                    ))
                )}
              </tbody>
            </table>
          </div>
        )}

      </main>
    </div>
  );
};

export default AdminPanel;
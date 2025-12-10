import { Project, Client, ContactSubmission, Subscriber } from '../types';

// Initial Data Seeding
const INITIAL_PROJECTS: Project[] = [
  {
    id: '1',
    name: 'Consultation',
    description: 'Expert consultation for your dream home planning and financial estimation.',
    imageUrl: 'https://picsum.photos/id/101/800/600',
  },
  {
    id: '2',
    name: 'Design',
    description: 'Modern and aesthetic architectural designs tailored to your lifestyle.',
    imageUrl: 'https://picsum.photos/id/102/800/600',
  },
  {
    id: '3',
    name: 'Marketing & Design',
    description: 'Strategic marketing combined with stunning visual design for properties.',
    imageUrl: 'https://picsum.photos/id/103/800/600',
  },
  {
    id: '4',
    name: 'Consultation & Marketing',
    description: 'Full-service package including market analysis and property consultation.',
    imageUrl: 'https://picsum.photos/id/104/800/600',
  },
];

const INITIAL_CLIENTS: Client[] = [
  {
    id: '1',
    name: 'Rowhan Smith',
    designation: 'CEO, Foreclosure',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.',
    imageUrl: 'https://picsum.photos/id/64/200/200',
  },
  {
    id: '2',
    name: 'Shipra Kayak',
    designation: 'Brand Designer',
    description: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.',
    imageUrl: 'https://picsum.photos/id/65/200/200',
  },
  {
    id: '3',
    name: 'John Lepore',
    designation: 'CEO, Foreclosure',
    description: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat.',
    imageUrl: 'https://picsum.photos/id/66/200/200',
  },
];

// Helper to simulate delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// LocalStorage Keys
const KEYS = {
  PROJECTS: 'db_projects',
  CLIENTS: 'db_clients',
  CONTACTS: 'db_contacts',
  SUBSCRIBERS: 'db_subscribers',
};

// Data Access Layer
class DataService {
  constructor() {
    this.init();
  }

  private init() {
    if (!localStorage.getItem(KEYS.PROJECTS)) {
      localStorage.setItem(KEYS.PROJECTS, JSON.stringify(INITIAL_PROJECTS));
    }
    if (!localStorage.getItem(KEYS.CLIENTS)) {
      localStorage.setItem(KEYS.CLIENTS, JSON.stringify(INITIAL_CLIENTS));
    }
    if (!localStorage.getItem(KEYS.CONTACTS)) {
      localStorage.setItem(KEYS.CONTACTS, JSON.stringify([]));
    }
    if (!localStorage.getItem(KEYS.SUBSCRIBERS)) {
      localStorage.setItem(KEYS.SUBSCRIBERS, JSON.stringify([]));
    }
  }

  // --- Projects ---
  async getProjects(): Promise<Project[]> {
    await delay(300);
    return JSON.parse(localStorage.getItem(KEYS.PROJECTS) || '[]');
  }

  async addProject(project: Omit<Project, 'id'>): Promise<Project> {
    await delay(300);
    const projects = await this.getProjects();
    const newProject = { ...project, id: Date.now().toString() };
    localStorage.setItem(KEYS.PROJECTS, JSON.stringify([...projects, newProject]));
    return newProject;
  }

  async deleteProject(id: string): Promise<void> {
    await delay(200);
    const projects = await this.getProjects();
    const filtered = projects.filter(p => p.id !== id);
    localStorage.setItem(KEYS.PROJECTS, JSON.stringify(filtered));
  }

  // --- Clients ---
  async getClients(): Promise<Client[]> {
    await delay(300);
    return JSON.parse(localStorage.getItem(KEYS.CLIENTS) || '[]');
  }

  async addClient(client: Omit<Client, 'id'>): Promise<Client> {
    await delay(300);
    const clients = await this.getClients();
    const newClient = { ...client, id: Date.now().toString() };
    localStorage.setItem(KEYS.CLIENTS, JSON.stringify([...clients, newClient]));
    return newClient;
  }

  async deleteClient(id: string): Promise<void> {
    await delay(200);
    const clients = await this.getClients();
    const filtered = clients.filter(c => c.id !== id);
    localStorage.setItem(KEYS.CLIENTS, JSON.stringify(filtered));
  }

  // --- Contacts ---
  async getContacts(): Promise<ContactSubmission[]> {
    await delay(300);
    return JSON.parse(localStorage.getItem(KEYS.CONTACTS) || '[]');
  }

  async submitContact(form: Omit<ContactSubmission, 'id' | 'submittedAt'>): Promise<void> {
    await delay(500);
    const contacts = await this.getContacts();
    const newContact = { 
      ...form, 
      id: Date.now().toString(),
      submittedAt: new Date().toISOString()
    };
    localStorage.setItem(KEYS.CONTACTS, JSON.stringify([...contacts, newContact]));
  }

  // --- Subscribers ---
  async getSubscribers(): Promise<Subscriber[]> {
    await delay(300);
    return JSON.parse(localStorage.getItem(KEYS.SUBSCRIBERS) || '[]');
  }

  async subscribeEmail(email: string): Promise<void> {
    await delay(400);
    const subs = await this.getSubscribers();
    if (subs.find(s => s.email === email)) return; // No duplicates
    const newSub = {
      id: Date.now().toString(),
      email,
      subscribedAt: new Date().toISOString()
    };
    localStorage.setItem(KEYS.SUBSCRIBERS, JSON.stringify([...subs, newSub]));
  }
}

export const dataService = new DataService();
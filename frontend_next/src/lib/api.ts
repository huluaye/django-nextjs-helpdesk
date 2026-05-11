import axios from 'axios';

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api/',
});

export interface Ticket {
  id?: number;
  title: string;
  description: string;
  status: 'open' | 'in-progress' | 'closed';
  created_at?: string;
}

export default api;
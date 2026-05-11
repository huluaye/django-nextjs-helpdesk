"use client";
import { useState, useEffect } from 'react';
import api, { Ticket } from '@/lib/api';
import { X } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  ticket?: Ticket;
  refresh: () => void;
}

export default function TicketModal({ isOpen, onClose, ticket, refresh }: Props) {
  const [formData, setFormData] = useState<Ticket>({ title: '', description: '', status: 'open' });

  useEffect(() => {
    if (ticket) setFormData(ticket);
    else setFormData({ title: '', description: '', status: 'open' });
  }, [ticket, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (ticket?.id) {
        await api.put(`tickets/${ticket.id}/`, formData);
      } else {
        await api.post('tickets/', formData);
      }
      refresh();
      onClose();
    } catch (err) {
      alert("Error saving ticket");
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-bold text-slate-800">{ticket ? 'Edit Ticket' : 'Create New Ticket'}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X size={24} /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Subject</label>
            <input required className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none" 
              value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Description</label>
            <textarea required className="w-full border rounded-lg p-2 h-32 resize-none focus:ring-2 focus:ring-blue-500 outline-none" 
              value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Status</label>
            <select className="w-full border rounded-lg p-2 bg-white" value={formData.status} 
              onChange={e => setFormData({...formData, status: e.target.value as any})}>
              <option value="open">Open</option>
              <option value="in-progress">In Progress</option>
              <option value="closed">Closed</option>
            </select>
          </div>
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-bold transition mt-4">
            {ticket ? 'Update Ticket' : 'Submit Ticket'}
          </button>
        </form>
      </div>
    </div>
  );
}
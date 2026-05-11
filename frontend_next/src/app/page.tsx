"use client";
import { useEffect, useState } from 'react';
import api, { Ticket } from '@/lib/api';
import { Search, Plus, Loader2, AlertCircle, Inbox, Trash2, Edit } from 'lucide-react';
import TicketModal from '@/components/TicketModal';

export default function HelpDesk() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | undefined>(undefined);

  const fetchTickets = async (query = "") => {
    setLoading(true);
    try {
      const response = await api.get(`tickets/?search=${query}`);
      setTickets(response.data);
      setError("");
    } catch (err) {
      setError("Failed to load tickets. Is the Django server running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounce = setTimeout(() => fetchTickets(search), 300);
    return () => clearTimeout(delayDebounce);
  }, [search]);

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure?")) return;
    await api.delete(`tickets/${id}/`);
    fetchTickets(search);
  };

  const openEdit = (ticket: Ticket) => {
    setSelectedTicket(ticket);
    setIsModalOpen(true);
  };

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Support Tickets</h1>
          <button 
            onClick={() => { setSelectedTicket(undefined); setIsModalOpen(true); }}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
          >
            <Plus size={20} /> New Ticket
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-3 text-slate-400" size={20} />
          <input 
            type="text"
            placeholder="Search by title or status..."
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition shadow-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Content States */}
        {loading ? (
          <div className="flex flex-col items-center py-20 text-slate-500">
            <Loader2 className="animate-spin mb-2" size={32} />
            <p>Loading your tickets...</p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center py-20 text-red-500 bg-red-50 rounded-xl border border-red-100">
            <AlertCircle size={32} className="mb-2" />
            <p>{error}</p>
          </div>
        ) : tickets.length === 0 ? (
          <div className="flex flex-col items-center py-20 text-slate-400 border-2 border-dashed border-slate-200 rounded-xl">
            <Inbox size={48} className="mb-2" />
            <p>No tickets found.</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {tickets.map((t) => (
              <div key={t.id} className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex justify-between items-center group">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className={`h-2.5 w-2.5 rounded-full ${t.status === 'open' ? 'bg-blue-500' : t.status === 'in-progress' ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                    <h3 className="font-semibold text-slate-800 text-lg">{t.title}</h3>
                  </div>
                  <p className="text-slate-600 text-sm line-clamp-1">{t.description}</p>
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => openEdit(t)} className="p-2 hover:bg-slate-100 text-slate-500 rounded-md"><Edit size={18} /></button>
                  <button onClick={() => t.id && handleDelete(t.id)} className="p-2 hover:bg-red-50 text-red-500 rounded-md"><Trash2 size={18} /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <TicketModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        ticket={selectedTicket} 
        refresh={() => fetchTickets(search)} 
      />
    </main>
  );
}
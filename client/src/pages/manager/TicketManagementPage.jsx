import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import api from '../../services/api.js';
import { fetchTickets, assignTicket } from '../../redux/ticketSlice.js';
import Card from '../../components/Card.jsx';

function TicketManagementPage() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.tickets);
  const [agents, setAgents] = useState([]);
  const [selectedAgent, setSelectedAgent] = useState('');
  const [assigning, setAssigning] = useState(null);

  useEffect(() => {
    dispatch(fetchTickets({}));
    api.get('/users/agents').then((res) => setAgents(res.data)).catch(() => setAgents([]));
  }, [dispatch]);

  const handleAssign = async (ticketId) => {
    if (!selectedAgent) return;
    setAssigning(ticketId);
    try {
      await dispatch(assignTicket({ id: ticketId, assignedTo: selectedAgent }));
      dispatch(fetchTickets({}));
    } finally {
      setAssigning(null);
    }
  };

  return (
    <div className="space-y-6">
      <Card title="Ticket Assignment">
        <div className="grid gap-4 md:grid-cols-2">
          <select value={selectedAgent} onChange={(e) => setSelectedAgent(e.target.value)} className="rounded-xl border border-slate-300 px-4 py-3">
            <option value="">Select support agent</option>
            {agents.map((agent) => (
              <option key={agent.id} value={agent.id}>{agent.name}</option>
            ))}
          </select>
          <button type="button" disabled={!selectedAgent} className="rounded-xl bg-slate-900 px-6 py-3 text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400">
            Select agent to assign
          </button>
        </div>
      </Card>
      <Card>
        {loading ? (
          <p>Loading tickets...</p>
        ) : error ? (
          <p className="text-rose-600">{error.message}</p>
        ) : items.length === 0 ? (
          <p className="text-slate-500">No tickets available.</p>
        ) : (
          <div className="space-y-4">
            {items.map((ticket) => (
              <div key={ticket.id} className="rounded-3xl border border-slate-200 p-4">
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{ticket.title}</h3>
                    <p className="text-sm text-slate-500">{ticket.category} • {ticket.priority}</p>
                  </div>
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">{ticket.status}</span>
                    <button type="button" onClick={() => handleAssign(ticket.id)} disabled={!selectedAgent || assigning === ticket.id} className="rounded-xl bg-slate-900 px-4 py-2 text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400">
                      {assigning === ticket.id ? 'Assigning...' : 'Assign to selected'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

export default TicketManagementPage;

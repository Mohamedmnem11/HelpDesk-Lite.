import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTickets } from '../../redux/ticketSlice.js';
import { Link } from 'react-router-dom';
import Card from '../../components/Card.jsx';
import { ticketCategories, ticketPriorities, ticketStatuses } from '../../features/ticketConstants.js';

function MyTicketsPage() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.tickets);
  const [filters, setFilters] = useState({ search: '', status: '', category: '', priority: '' });

  useEffect(() => {
    dispatch(fetchTickets(filters));
  }, [dispatch, filters]);

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="space-y-6">
      <Card title="My Tickets">
        <div className="grid gap-4 md:grid-cols-4">
          <input name="search" value={filters.search} onChange={handleChange} placeholder="Search by title" className="rounded-xl border border-slate-300 px-4 py-3" />
          <select name="status" value={filters.status} onChange={handleChange} className="rounded-xl border border-slate-300 px-4 py-3">
            <option value="">All Status</option>
            {ticketStatuses.map((status) => <option key={status} value={status}>{status}</option>)}
          </select>
          <select name="category" value={filters.category} onChange={handleChange} className="rounded-xl border border-slate-300 px-4 py-3">
            <option value="">All Category</option>
            {ticketCategories.map((category) => <option key={category} value={category}>{category}</option>)}
          </select>
          <select name="priority" value={filters.priority} onChange={handleChange} className="rounded-xl border border-slate-300 px-4 py-3">
            <option value="">All Priority</option>
            {ticketPriorities.map((priority) => <option key={priority} value={priority}>{priority}</option>)}
          </select>
        </div>
      </Card>
      <Card>
        {loading ? (
          <p>Loading tickets...</p>
        ) : error ? (
          <p className="text-rose-600">{error.message}</p>
        ) : items.length === 0 ? (
          <p className="text-slate-500">No tickets found. Create a ticket to get started.</p>
        ) : (
          <div className="space-y-4">
            {items.map((ticket) => (
              <Link key={ticket.id} to={`/tickets/${ticket.id}`} className="block rounded-3xl border border-slate-200 p-4 hover:border-slate-400">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{ticket.title}</h3>
                    <p className="text-sm text-slate-500">{ticket.category} • {ticket.priority}</p>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">{ticket.status}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

export default MyTicketsPage;

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTickets } from '../../redux/ticketSlice.js';
import { Link } from 'react-router-dom';
import Card from '../../components/Card.jsx';

function AssignedTicketsPage() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.tickets);

  useEffect(() => {
    dispatch(fetchTickets({ status: 'ASSIGNED' }));
  }, [dispatch]);

  return (
    <div className="space-y-6">
      <Card title="Assigned Tickets">
        {loading ? (
          <p>Loading tickets...</p>
        ) : error ? (
          <p className="text-rose-600">{error.message}</p>
        ) : items.length === 0 ? (
          <p className="text-slate-500">No assigned tickets available.</p>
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

export default AssignedTicketsPage;

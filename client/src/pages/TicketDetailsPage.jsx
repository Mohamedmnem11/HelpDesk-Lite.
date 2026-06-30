import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import api from '../services/api.js';
import { fetchTicket, addTicketNote, updateTicketStatus } from '../redux/ticketSlice.js';
import Card from '../components/Card.jsx';

function TicketDetailsPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentTicket } = useSelector((state) => state.tickets);
  const [note, setNote] = useState('');
  const [notes, setNotes] = useState([]);
  const [status, setStatus] = useState('');

  useEffect(() => {
    dispatch(fetchTicket(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (currentTicket) {
      setStatus(currentTicket.status);
      api.get(`/tickets/${id}/notes`).then((res) => setNotes(res.data)).catch(() => setNotes([]));
    }
  }, [currentTicket, id]);

  const submitNote = async (e) => {
    e.preventDefault();
    if (!note.trim()) return;
    const result = await dispatch(addTicketNote({ id, note }));
    if (result.meta.requestStatus === 'fulfilled') {
      setNotes((prev) => [...prev, result.payload]);
      setNote('');
    }
  };

  const changeStatus = async (e) => {
    const next = e.target.value;
    setStatus(next);
    await dispatch(updateTicketStatus({ id, status: next }));
  };

  if (!currentTicket) {
    return <p>Loading ticket...</p>;
  }

  return (
    <div className="space-y-6">
      <Card title={currentTicket.title}>
        <p className="text-slate-700">{currentTicket.description}</p>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Category</p>
            <p className="mt-2 text-lg font-semibold">{currentTicket.category}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Priority</p>
            <p className="mt-2 text-lg font-semibold">{currentTicket.priority}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Status</p>
            <p className="mt-2 text-lg font-semibold">{currentTicket.status}</p>
          </div>
        </div>
      </Card>
      <Card title="Notes History">
        {notes.length === 0 ? (
          <p className="text-slate-500">No notes yet for this ticket.</p>
        ) : (
          <div className="space-y-3">
            {notes.map((item) => (
              <div key={item.id} className="rounded-3xl border border-slate-200 p-4">
                <p className="text-sm text-slate-500">{item.User?.name || 'Unknown'} • {new Date(item.createdAt).toLocaleString()}</p>
                <p className="mt-2 text-slate-700">{item.note}</p>
              </div>
            ))}
          </div>
        )}
      </Card>
      <Card title="Add Note">
        <form className="space-y-4" onSubmit={submitNote}>
          <textarea value={note} onChange={(e) => setNote(e.target.value)} rows="4" className="w-full rounded-xl border border-slate-300 px-4 py-3" placeholder="Describe next action or comment" />
          <button type="submit" className="rounded-xl bg-slate-900 px-6 py-3 text-white hover:bg-slate-800">Add Note</button>
        </form>
      </Card>
    </div>
  );
}

export default TicketDetailsPage;

import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { createTicket } from '../../redux/ticketSlice.js';
import Card from '../../components/Card.jsx';

import { ticketCategories, ticketPriorities } from '../../features/ticketConstants.js';

function CreateTicketPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', description: '', category: ticketCategories[0], priority: ticketPriorities[0] });
  const { loading, error } = useSelector((state) => state.tickets);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(createTicket(form));
    if (result.meta.requestStatus === 'fulfilled') {
      navigate('/my-tickets');
    }
  };

  return (
    <Card title="Create Ticket">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">Title</label>
          <input type="text" name="title" value={form.title} onChange={handleChange} className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Description</label>
          <textarea name="description" value={form.description} onChange={handleChange} rows="5" className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3" required />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-slate-700">Category</label>
            <select name="category" value={form.category} onChange={handleChange} className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3">
              {ticketCategories.map((category) => <option key={category} value={category}>{category}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Priority</label>
            <select name="priority" value={form.priority} onChange={handleChange} className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3">
              {ticketPriorities.map((priority) => <option key={priority} value={priority}>{priority}</option>)}
            </select>
          </div>
        </div>
        {error?.message && <p className="text-rose-600">{error.message}</p>}
        <button type="submit" className="rounded-xl bg-slate-900 px-6 py-3 text-white hover:bg-slate-800">{loading ? 'Creating...' : 'Create Ticket'}</button>
      </form>
    </Card>
  );
}

export default CreateTicketPage;

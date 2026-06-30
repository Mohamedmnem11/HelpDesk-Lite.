import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../../redux/authSlice.js';
import { userRoles, defaultRole } from '../../features/authConstants.js';

function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const auth = useSelector((state) => state.auth);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: defaultRole });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(registerUser(form));
    if (result.meta.requestStatus === 'fulfilled') {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-lg">
        <h1 className="mb-6 text-3xl font-bold text-slate-900">Register</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-sm font-medium text-slate-700">
            Full Name
            <input type="text" name="name" value={form.name} onChange={handleChange} className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3" required />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Email
            <input type="email" name="email" value={form.email} onChange={handleChange} className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3" required />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Password
            <input type="password" name="password" value={form.password} onChange={handleChange} className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3" required />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Role
            <select name="role" value={form.role} onChange={handleChange} className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3">
              {userRoles.map((role) => (
                <option key={role} value={role}>
                  {role.replace('_', ' ')}
                </option>
              ))}
            </select>
          </label>
          {auth.error?.message && <p className="text-rose-600">{auth.error.message}</p>}
          <button type="submit" className="w-full rounded-xl bg-slate-900 px-4 py-3 text-white hover:bg-slate-800">
            {auth.loading ? 'Registering...' : 'Register'}
          </button>
        </form>
        <p className="mt-6 text-sm text-slate-500">
          Already have an account? <Link to="/login" className="text-slate-900 underline">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default RegisterPage;

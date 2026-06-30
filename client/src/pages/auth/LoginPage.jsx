import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../../redux/authSlice.js';

function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const auth = useSelector((state) => state.auth);
  const [form, setForm] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(loginUser(form));
    if (result.meta.requestStatus === 'fulfilled') {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-lg">
        <h1 className="mb-6 text-3xl font-bold text-slate-900">Login</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-sm font-medium text-slate-700">
            Email
            <input type="email" name="email" value={form.email} onChange={handleChange} className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3" required />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Password
            <input type="password" name="password" value={form.password} onChange={handleChange} className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3" required />
          </label>
          {auth.error?.message && <p className="text-rose-600">{auth.error.message}</p>}
          <button type="submit" className="w-full rounded-xl bg-slate-900 px-4 py-3 text-white hover:bg-slate-800">
            {auth.loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <p className="mt-6 text-sm text-slate-500">
          Don&apos;t have an account? <Link to="/register" className="text-slate-900 underline">Register</Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;

import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice.js';
import api from '../services/api.js';

const menuItems = [
  { label: 'Dashboard', to: '/' },
  { label: 'Create Ticket', to: '/create-ticket', roles: ['employee'] },
  { label: 'My Tickets', to: '/my-tickets', roles: ['employee'] },
  { label: 'Assigned Tickets', to: '/assigned-tickets', roles: ['support_agent'] },
  { label: 'Manager Dashboard', to: '/manager/dashboard', roles: ['manager'] },
  { label: 'Ticket Management', to: '/manager/tickets', roles: ['manager'] },
];

function Layout() {
  const auth = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="flex flex-col lg:flex-row">
        <aside className="w-full lg:w-72 bg-slate-900 text-white min-h-screen px-4 py-6">
          <div className="mb-10">
            <h1 className="text-2xl font-bold">HelpDesk Lite</h1>
            <p className="text-slate-400 mt-2">Role: {auth.user?.role}</p>
          </div>
          <nav className="space-y-2">
            {menuItems.map((item) => {
              if (item.roles && !item.roles.includes(auth.user?.role)) return null;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) => `block rounded-lg px-4 py-3 text-sm ${isActive ? 'bg-slate-700 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`}
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>
          <button type="button" onClick={handleLogout} className="mt-8 w-full rounded-lg bg-rose-500 px-4 py-3 text-white hover:bg-rose-600">
            Logout
          </button>
        </aside>
        <main className="flex-1 p-6">
          <header className="mb-6 flex items-center justify-between rounded-2xl bg-white px-6 py-4 shadow-sm">
            <div>
              <h2 className="text-xl font-semibold">Welcome back, {auth.user?.name}</h2>
              <p className="text-sm text-slate-500">Use the sidebar to navigate HelpDesk Lite.</p>
            </div>
          </header>
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

export default Layout;

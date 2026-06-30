import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import LoginPage from './pages/auth/LoginPage.jsx';
import RegisterPage from './pages/auth/RegisterPage.jsx';
import EmployeeDashboard from './pages/employee/EmployeeDashboard.jsx';
import CreateTicketPage from './pages/employee/CreateTicketPage.jsx';
import MyTicketsPage from './pages/employee/MyTicketsPage.jsx';
import TicketDetailsPage from './pages/TicketDetailsPage.jsx';
import AssignedTicketsPage from './pages/agent/AssignedTicketsPage.jsx';
import ManagerDashboardPage from './pages/manager/ManagerDashboardPage.jsx';
import TicketManagementPage from './pages/manager/TicketManagementPage.jsx';
import Layout from './components/Layout.jsx';

function ProtectedRoute({ children, roles }) {
  const auth = useSelector((state) => state.auth);
  if (!auth.token) {
    return <Navigate to="/login" replace />;
  }
  if (roles && !roles.includes(auth.user.role)) {
    return <Navigate to="/" replace />;
  }
  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route index element={<ProtectedRoute><EmployeeDashboard /></ProtectedRoute>} />
          <Route path="create-ticket" element={<ProtectedRoute roles={['employee']}><CreateTicketPage /></ProtectedRoute>} />
          <Route path="my-tickets" element={<ProtectedRoute roles={['employee']}><MyTicketsPage /></ProtectedRoute>} />
          <Route path="tickets/:id" element={<ProtectedRoute><TicketDetailsPage /></ProtectedRoute>} />
          <Route path="assigned-tickets" element={<ProtectedRoute roles={['support_agent']}><AssignedTicketsPage /></ProtectedRoute>} />
          <Route path="manager/dashboard" element={<ProtectedRoute roles={['manager']}><ManagerDashboardPage /></ProtectedRoute>} />
          <Route path="manager/tickets" element={<ProtectedRoute roles={['manager']}><TicketManagementPage /></ProtectedRoute>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSummary, fetchStats } from '../../redux/dashboardSlice.js';
import Card from '../../components/Card.jsx';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

function ManagerDashboardPage() {
  const dispatch = useDispatch();
  const { summary, stats, loading, error } = useSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(fetchSummary());
    dispatch(fetchStats());
  }, [dispatch]);

  const statusData = {
    labels: stats?.statusData.map((item) => item.status) || [],
    datasets: [{ data: stats?.statusData.map((item) => item.count) || [], backgroundColor: ['#0f766e', '#2563eb', '#f59e0b', '#a855f7', '#ef4444', '#334155'] }],
  };

  const priorityData = {
    labels: stats?.priorityData.map((item) => item.priority) || [],
    datasets: [{ data: stats?.priorityData.map((item) => item.count) || [], backgroundColor: ['#10b981', '#3b82f6', '#f97316', '#ef4444'] }],
  };

  return (
    <div className="space-y-6">
      {error && <p className="text-rose-600">{error.message}</p>}
      <div className="grid gap-4 md:grid-cols-3">
        {['totalTickets', 'openTickets', 'assignedTickets', 'inProgressTickets', 'resolvedTickets', 'delayedTickets'].map((key) => (
          <Card key={key} title={key.replace(/([A-Z])/g, ' $1').trim()}>
            <div className="text-3xl font-semibold text-slate-900">{loading ? '...' : summary?.[key] ?? 0}</div>
          </Card>
        ))}
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <Card title="Tickets by Status">
          <Doughnut data={statusData} />
        </Card>
        <Card title="Tickets by Priority">
          <Doughnut data={priorityData} />
        </Card>
      </div>
    </div>
  );
}

export default ManagerDashboardPage;

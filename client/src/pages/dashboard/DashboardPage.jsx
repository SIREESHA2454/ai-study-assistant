// src/pages/dashboard/DashboardPage.jsx
import { useAuth } from '../../context/AuthContext.jsx';

const DashboardPage = () => {
  const { user, logout } = useAuth();

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Dashboard</h1>
      <p>Welcome, {user?.name}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default DashboardPage;
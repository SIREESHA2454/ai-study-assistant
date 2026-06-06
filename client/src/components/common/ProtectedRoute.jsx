// src/components/common/ProtectedRoute.jsx
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  // Still checking localStorage — don't redirect yet
  if (loading) return <div>Loading...</div>;

  // Not logged in — send to login page
  if (!user) return <Navigate to="/login" replace />;

  // Logged in — render the page
  return children;
};

export default ProtectedRoute;
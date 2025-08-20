import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.jsx';
import Dashboard from '../components/dashboard/Dashboard';
import Spinner from '../components/common/Spinner';

const DashboardPage = () => {
  const { user, loading } = useAuth(); // Removed 'logout' as it's not needed here anymore
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
  }, [user, loading, navigate]);

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen"><Spinner /></div>;
  }

  // The logout button that was here has been removed.
  return user ? <Dashboard /> : null;
};

export default DashboardPage;
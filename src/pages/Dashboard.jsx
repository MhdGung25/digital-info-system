import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import DashboardUI from '../components/DashboardUI';
import { toast } from 'react-hot-toast';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
  let isMounted = true;
  const fetchData = async () => {
    try {
      const token = localStorage.getItem('auth_token');
      if (!token) {
        if (isMounted) navigate('/login');
        return;
      }
      const res = await api.get('/auth/dashboard-data');
      if (isMounted) setData(res.data.data);
    } catch (err) {
      if (isMounted && err.response?.status === 401) {
        toast.dismiss();
        navigate('/login');
      }
    } finally {
      if (isMounted) setLoading(false);
    }
  };
  fetchData();
  return () => { isMounted = false; };
}, [navigate]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return <DashboardUI userName={data?.user_name} stats={data?.stats} />;
}
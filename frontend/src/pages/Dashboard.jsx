import React, { useState, useEffect } from 'react';
import { Users, BookOpen, TrendingUp, Award } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import api from '../api/axios';

const StatCard = ({ title, value, icon: Icon, colorClass, delay }) => (
  <div 
    className="glass-panel p-6 relative overflow-hidden group"
    style={{ animation: `fadeIn 0.5s ease-out ${delay}s both` }}
  >
    <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full opacity-10 bg-current transition-transform group-hover:scale-150 duration-500" />
    <div className="flex justify-between items-start">
      <div>
        <p className="text-gray-400 text-sm font-medium mb-1">{title}</p>
        <h3 className="text-4xl font-bold text-white tracking-tight">{value}</h3>
      </div>
      <div className={`p-4 rounded-2xl ${colorClass} bg-opacity-10 text-current shadow-lg shadow-current/20 backdrop-blur-md`}>
        <Icon size={24} />
      </div>
    </div>
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalStudents: 0,
    uniqueCourses: 0,
    courseDistribution: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/students/stats');
        setStats(data);
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return <div className="h-full flex items-center justify-center"><div className="w-10 h-10 border-4 border-brand-500 border-t-transparent rounded-full animate-spin"></div></div>;
  }

  // Format data for chart
  const chartData = stats.courseDistribution.map(item => ({
    name: item.course,
    count: item.count
  }));

  return (
    <div className="space-y-8 pb-10">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Overview</h1>
          <p className="text-gray-400 mt-1">Welcome back! Here's what's happening today.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Students" 
          value={stats.totalStudents} 
          icon={Users} 
          colorClass="text-brand-500 bg-brand-500"
          delay={0.1}
        />
        <StatCard 
          title="Active Courses" 
          value={stats.uniqueCourses} 
          icon={BookOpen} 
          colorClass="text-accent-pink bg-accent-pink"
          delay={0.2}
        />
        <StatCard 
          title="Average Score" 
          value="85%" 
          icon={TrendingUp} 
          colorClass="text-accent-teal bg-accent-teal"
          delay={0.3}
        />
        <StatCard 
          title="Top Performers" 
          value="12" 
          icon={Award} 
          colorClass="text-accent-purple bg-accent-purple"
          delay={0.4}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel p-6 animate-[fadeIn_0.5s_ease-out_0.5s_both]">
          <h2 className="text-xl font-bold text-white mb-6">Course Distribution</h2>
          <div className="h-[300px] w-full">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1F1F2A" vertical={false} />
                  <XAxis dataKey="name" stroke="#6B7280" tickLine={false} axisLine={false} />
                  <YAxis stroke="#6B7280" tickLine={false} axisLine={false} />
                  <Tooltip 
                    cursor={{fill: '#1F1F2A'}} 
                    contentStyle={{ backgroundColor: '#14141A', borderColor: '#1F1F2A', borderRadius: '12px' }}
                  />
                  <Bar dataKey="count" fill="#6366f1" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-500">No data available. Add students to see distribution.</div>
            )}
          </div>
        </div>

        <div className="glass-panel p-6 animate-[fadeIn_0.5s_ease-out_0.6s_both]">
          <h2 className="text-xl font-bold text-white mb-6">System Status</h2>
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-green-500/10 text-green-500 flex items-center justify-center">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              </div>
              <div>
                <p className="text-white font-medium">Database Connected</p>
                <p className="text-sm text-gray-400">SQLite is running</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-brand-500/10 text-brand-500 flex items-center justify-center">
                <div className="w-3 h-3 bg-brand-500 rounded-full animate-pulse"></div>
              </div>
              <div>
                <p className="text-white font-medium">API Server</p>
                <p className="text-sm text-gray-400">Express on port 5000</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Keyframes for animation */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;

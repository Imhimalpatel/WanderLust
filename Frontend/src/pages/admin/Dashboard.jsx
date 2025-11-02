import React from 'react';
import Sidebar from '../../components/admin/Sidebar';
import Topbar from '../../components/admin/Topbar';
import StatCard from '../../components/admin/StatCard';

const Dashboard = () => {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 bg-gray-100">
        <Topbar />

        {/* Stats Section */}
        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <StatCard title="Total Users" value="1,25,70,250" />
          <StatCard title="Total Bookings" value="74,78,49,980" />
          <StatCard title="Total Revenue" value="₹5,00,00,00,000" />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

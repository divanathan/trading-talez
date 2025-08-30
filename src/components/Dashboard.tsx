import React from 'react';
import { DollarSign, TrendingUp, TrendingDown, Calendar } from 'lucide-react';
import { DashboardProps } from '../types';

const Dashboard: React.FC<DashboardProps> = ({ stats }) => {
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const StatCard: React.FC<{
    title: string;
    value: string;
    icon: React.ReactNode;
    colorClass: string;
    bgColorClass: string;
  }> = ({ title, value, icon, colorClass, bgColorClass }) => (
    <div className={`${bgColorClass} rounded-lg shadow-md p-6 fade-in`}>
      <div className="flex items-center">
        <div className={`${colorClass} p-2 rounded-lg`}>
          {icon}
        </div>
        <div className="ml-4">
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <StatCard
        title="Total Trades"
        value={stats.totalTrades.toString()}
        icon={<DollarSign className="h-6 w-6 text-white" />}
        colorClass="bg-blue-600"
        bgColorClass="bg-white"
      />
      
      <StatCard
        title="Total Invested"
        value={formatCurrency(stats.totalInvested)}
        icon={<TrendingDown className="h-6 w-6 text-white" />}
        colorClass="bg-red-600"
        bgColorClass="bg-white"
      />
      
      <StatCard
        title="Total Returns"
        value={formatCurrency(stats.totalReturns)}
        icon={<TrendingUp className="h-6 w-6 text-white" />}
        colorClass="bg-green-600"
        bgColorClass="bg-white"
      />
      
      <StatCard
        title="Net Position"
        value={formatCurrency(stats.netPosition)}
        icon={<Calendar className="h-6 w-6 text-white" />}
        colorClass={stats.netPosition >= 0 ? "bg-green-600" : "bg-red-600"}
        bgColorClass="bg-white"
      />
    </div>
  );
};

export default Dashboard;
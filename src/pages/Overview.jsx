import React from 'react';
import { useFilters } from '../context/FilterContext';
import StatCard from '../components/StatCard';
import ChartCard from '../components/ChartCard';
import { DollarSign, Users, Target, Activity, FileSpreadsheet, ArrowRight } from 'lucide-react';
import { 
  ResponsiveContainer, AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip, 
  PieChart, Pie, Cell, Legend, BarChart, Bar 
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-3 rounded-xl border border-white/10 shadow-xl text-xxs font-medium bg-[#11121acc]/95 backdrop-blur-md">
        <p className="text-gray-400 font-bold mb-1.5">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} style={{ color: entry.color }} className="flex items-center gap-2 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: entry.color }}></span>
            {entry.name}: {entry.name.includes('Rate') || entry.name.includes('Growth') 
              ? `${entry.value}%` 
              : entry.name.includes('Revenue') || entry.name.includes('Target') || entry.name.includes('Profit')
                ? `$${new Intl.NumberFormat().format(entry.value)}`
                : new Intl.NumberFormat().format(entry.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const Overview = ({ data, isLoading }) => {
  const { department } = useFilters();
  const { overviewStats, revenueTrend, categoryBreakdown, funnelData, recentOrders } = data;

  const COLORS = ['#00f2fe', '#8a2be2', '#ff007f', '#ffaa00'];

  return (
    <div className="space-y-6">
      {/* 4 Stat Cards Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Total Gross Revenue"
          value={overviewStats.revenue.value}
          growth={overviewStats.revenue.growth}
          icon={DollarSign}
          sparkline={overviewStats.revenue.sparkline}
          format="currency"
        />
        <StatCard
          title="Active Customers"
          value={overviewStats.users.value}
          growth={overviewStats.users.growth}
          icon={Users}
          sparkline={overviewStats.users.sparkline}
        />
        <StatCard
          title="Conversion Rate"
          value={overviewStats.conversion.value}
          growth={overviewStats.conversion.growth}
          icon={Target}
          sparkline={overviewStats.conversion.sparkline}
          format="percentage"
        />
        <StatCard
          title="Net Operating Profit"
          value={overviewStats.profit.value}
          growth={overviewStats.profit.growth}
          icon={Activity}
          sparkline={overviewStats.profit.sparkline}
          format="currency"
        />
      </div>

      {/* Primary Chart Row: Revenue trend vs target */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ChartCard 
            title="Revenue Performance Trend" 
            subtitle="Comparing gross revenue metrics against projected targets"
            isLoading={isLoading}
          >
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={revenueTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00f2fe" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#00f2fe" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorTarget" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8a2be2" stopOpacity={0.05}/>
                    <stop offset="95%" stopColor="#8a2be2" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.03)" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="rgba(255, 255, 255, 0.3)" 
                  fontSize={9} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="rgba(255, 255, 255, 0.3)" 
                  fontSize={9} 
                  tickLine={false} 
                  axisLine={false}
                  tickFormatter={(val) => `$${val > 999 ? (val / 1000) + 'k' : val}`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                  type="monotone" 
                  dataKey="Revenue" 
                  stroke="#00f2fe" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorRev)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="Target" 
                  stroke="#8a2be2" 
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                  fillOpacity={1} 
                  fill="url(#colorTarget)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        <div>
          <ChartCard 
            title="Distribution by Sector" 
            subtitle="Breakdown of sales generation by category"
            isLoading={isLoading}
          >
            <ResponsiveContainer width="100%" height={230}>
              <PieChart>
                <Pie
                  data={categoryBreakdown}
                  cx="50%"
                  cy="45%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {categoryBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="rgba(0,0,0,0.4)" strokeWidth={1} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend 
                  verticalAlign="bottom" 
                  align="center"
                  iconSize={8}
                  iconType="circle"
                  wrapperStyle={{ fontSize: '9px', color: '#9ca3af', paddingTop: '10px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>

      {/* Bottom Grid: Funnel & Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div>
          <ChartCard 
            title="Sales Funnel Conversion" 
            subtitle="Pipeline dropoff metrics from impressions to checkout"
            isLoading={isLoading}
          >
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={funnelData} layout="vertical" margin={{ top: 10, right: 20, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.03)" horizontal={false} />
                <XAxis type="number" hide />
                <YAxis 
                  type="category" 
                  dataKey="name" 
                  stroke="rgba(255, 255, 255, 0.4)" 
                  fontSize={8} 
                  tickLine={false} 
                  axisLine={false} 
                  width={90}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="value" radius={[0, 8, 8, 0]} barSize={16}>
                  {funnelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        <div className="lg:col-span-2">
          <div className="glass-card p-6 rounded-2xl flex flex-col h-full border border-white/5 justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-bold text-white tracking-wide font-display">Recent Order Transactions</h3>
                  <p className="text-[10px] text-gray-500 font-medium mt-0.5">Real-time incoming customer logs</p>
                </div>
                <div className="bg-white/[0.02] border border-white/5 p-1.5 rounded-lg text-gray-400">
                  <FileSpreadsheet size={14} />
                </div>
              </div>

              {/* Transactions Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/5 text-[9px] font-bold text-gray-500 uppercase tracking-wider">
                      <th className="pb-3 font-semibold">Order ID</th>
                      <th className="pb-3 font-semibold">Customer</th>
                      <th className="pb-3 font-semibold">Product</th>
                      <th className="pb-3 font-semibold">Date</th>
                      <th className="pb-3 font-semibold text-right">Amount</th>
                      <th className="pb-3 font-semibold text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-xxs font-medium">
                    {recentOrders.map((order, idx) => (
                      <tr key={idx} className="hover:bg-white/[0.01]">
                        <td className="py-3 text-accentCyan font-bold">{order.id}</td>
                        <td className="py-3 text-gray-300">{order.customer}</td>
                        <td className="py-3 text-gray-400">{order.product}</td>
                        <td className="py-3 text-gray-500">{order.date}</td>
                        <td className="py-3 text-right font-bold text-white">
                          ${new Intl.NumberFormat().format(order.amount)}
                        </td>
                        <td className="py-3 text-center">
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${order.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-400' : order.status === 'Pending' ? 'bg-amber-500/10 text-amber-400' : 'bg-red-500/10 text-red-400'}`}>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="pt-4 border-t border-white/5 flex items-center justify-end text-xxs font-bold text-accentCyan hover:text-white cursor-pointer transition-all gap-1.5">
              <span>View All Transactions</span>
              <ArrowRight size={12} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;

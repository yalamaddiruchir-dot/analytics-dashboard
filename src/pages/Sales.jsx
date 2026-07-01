import React from 'react';
import ChartCard from '../components/ChartCard';
import { useFilters } from '../context/FilterContext';
import { 
  ResponsiveContainer, ComposedChart, Line, Bar, CartesianGrid, XAxis, YAxis, Tooltip, Legend 
} from 'recharts';
import { TrendingUp, Award, ShoppingBag, Percent } from 'lucide-react';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-3 rounded-xl border border-white/10 shadow-xl text-xxs font-medium bg-[#11121acc]/95 backdrop-blur-md">
        <p className="text-gray-400 font-bold mb-1.5">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} style={{ color: entry.color }} className="flex items-center gap-2 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: entry.color }}></span>
            {entry.name}: ${new Intl.NumberFormat().format(entry.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const Sales = ({ data, isLoading }) => {
  const { department } = useFilters();
  const { revenueTrend } = data;

  // Mock product performance based on sector
  const getProductsList = () => {
    if (department === 'SaaS') {
      return [
        { name: 'Aura Cloud Subscription (Annual)', category: 'SaaS Core', units: 1420, revenue: 142000, growth: 22.4 },
        { name: 'Aura Premium Bundle (Monthly)', category: 'SaaS Core', units: 4890, revenue: 48900, growth: 12.8 },
        { name: 'Developer Seats Addon', category: 'SaaS Seating', units: 12400, revenue: 24800, growth: 8.5 },
        { name: 'Enterprise Custom Integration SLA', category: 'SaaS Premium', units: 14, revenue: 70000, growth: 34.0 }
      ];
    }
    if (department === 'E-commerce') {
      return [
        { name: 'Acoustic Sound Cancelling Headphones', category: 'Electronics', units: 850, revenue: 170000, growth: 18.2 },
        { name: 'Ergonomic Developer Desk Chair', category: 'Office Goods', units: 320, revenue: 96000, growth: 11.5 },
        { name: 'Ultra-thin Mechanical Keyboard v2', category: 'Accessories', units: 1450, revenue: 87000, growth: 4.8 },
        { name: 'Smart Fitness Tracker Pro', category: 'Wearables', units: 1200, revenue: 60000, growth: -2.4 }
      ];
    }
    if (department === 'Enterprise') {
      return [
        { name: 'Government Scale Software Suite', category: 'Licenses', units: 3, revenue: 450000, growth: 45.0 },
        { name: 'Fortune 500 Infrastructure Audit', category: 'Services', units: 8, revenue: 240000, growth: 18.0 },
        { name: 'Corporate Dedicated Cloud SLA', category: 'Infrastructure', units: 12, revenue: 180000, growth: 14.2 },
        { name: 'Global Database Cluster Config', category: 'Implementation', units: 22, revenue: 110000, growth: 8.9 }
      ];
    }
    // Default All
    return [
      { name: 'Enterprise Software Hub Licenses', category: 'Corporate B2B', units: 28, revenue: 280000, growth: 28.4 },
      { name: 'Developer Cloud Subscriptions', category: 'SaaS Recurring', units: 8200, revenue: 164000, growth: 14.8 },
      { name: 'Premium Consultant Training Programs', category: 'Professional Services', units: 145, revenue: 72500, growth: 6.2 },
      { name: 'Specialist API Custom Gateway Integration', category: 'Enterprise Services', units: 18, revenue: 54000, growth: 21.0 }
    ];
  };

  const products = getProductsList();

  return (
    <div className="space-y-6">
      {/* Visual Header Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="glass-card p-5 rounded-2xl flex items-center gap-4 border-l-2 border-l-accentCyan">
          <div className="bg-accentCyan/10 p-2.5 rounded-xl text-accentCyan">
            <Award size={18} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Highest Revenue Core</p>
            <p className="text-sm font-extrabold text-white mt-0.5">{products[0].name}</p>
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl flex items-center gap-4 border-l-2 border-l-accentBlue">
          <div className="bg-accentBlue/10 p-2.5 rounded-xl text-accentBlue">
            <ShoppingBag size={18} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Total Transactional Units</p>
            <p className="text-sm font-extrabold text-white mt-0.5">
              {new Intl.NumberFormat().format(products.reduce((acc, curr) => acc + curr.units, 0))} units
            </p>
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl flex items-center gap-4 border-l-2 border-l-accentPurple">
          <div className="bg-accentPurple/10 p-2.5 rounded-xl text-accentPurple">
            <Percent size={18} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Avg Profit Margin</p>
            <p className="text-sm font-extrabold text-white mt-0.5">62.8% gross margin</p>
          </div>
        </div>
      </div>

      {/* Composed Chart: Revenue & Profit Comparison */}
      <div>
        <ChartCard 
          title="Revenue & Profit Analysis" 
          subtitle="Composed visualization of net profits (bars) and gross revenue (line)"
          isLoading={isLoading}
        >
          <ResponsiveContainer width="100%" height={280}>
            <ComposedChart data={revenueTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.03)" vertical={false} />
              <XAxis dataKey="name" stroke="rgba(255, 255, 255, 0.3)" fontSize={9} tickLine={false} axisLine={false} />
              <YAxis 
                stroke="rgba(255, 255, 255, 0.3)" 
                fontSize={9} 
                tickLine={false} 
                axisLine={false}
                tickFormatter={(val) => `$${val > 999 ? (val / 1000) + 'k' : val}`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                verticalAlign="top"
                align="right"
                iconSize={8}
                iconType="circle"
                wrapperStyle={{ fontSize: '9px', color: '#9ca3af', paddingBottom: '15px' }}
              />
              <Bar dataKey="Profit" fill="rgba(0, 242, 254, 0.15)" stroke="#00f2fe" strokeWidth={1} radius={[4, 4, 0, 0]} barSize={20} name="Operating Profit" />
              <Line type="monotone" dataKey="Revenue" stroke="#8a2be2" strokeWidth={2} dot={{ r: 2 }} activeDot={{ r: 4 }} name="Gross Revenue" />
            </ComposedChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Product breakdown table */}
      <div className="glass-card p-6 rounded-2xl border border-white/5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold text-white tracking-wide font-display">Product Ledger Performance</h3>
            <p className="text-[10px] text-gray-500 font-medium mt-0.5">SaaS and sales items sorted by gross turnover yield</p>
          </div>
          <div className="bg-accentCyan/10 px-2.5 py-1 rounded-lg border border-accentCyan/20 text-accentCyan flex items-center gap-1">
            <TrendingUp size={12} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Top Performers</span>
          </div>
        </div>

        {/* Ledger table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 text-[9px] font-bold text-gray-500 uppercase tracking-wider">
                <th className="pb-3 font-semibold">Product Title</th>
                <th className="pb-3 font-semibold">Department Segment</th>
                <th className="pb-3 font-semibold text-right font-sans">Units Sold</th>
                <th className="pb-3 font-semibold text-right">Yield Revenue</th>
                <th className="pb-3 font-semibold text-right">Growth Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xxs font-medium">
              {products.map((p, idx) => (
                <tr key={idx} className="hover:bg-white/[0.01]">
                  <td className="py-3.5 text-white font-bold">{p.name}</td>
                  <td className="py-3.5 text-gray-400">{p.category}</td>
                  <td className="py-3.5 text-right font-sans text-gray-300 font-bold">
                    {new Intl.NumberFormat().format(p.units)}
                  </td>
                  <td className="py-3.5 text-right text-accentCyan font-extrabold">
                    ${new Intl.NumberFormat().format(p.revenue)}
                  </td>
                  <td className={`py-3.5 text-right font-bold ${p.growth >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {p.growth >= 0 ? '+' : ''}{p.growth}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Sales;

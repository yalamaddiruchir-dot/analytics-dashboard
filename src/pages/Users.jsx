import React from 'react';
import ChartCard from '../components/ChartCard';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, AreaChart, Area } from 'recharts';
import { UserCheck, Sparkles, LogIn } from 'lucide-react';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-3 rounded-xl border border-white/10 shadow-xl text-xxs font-medium bg-[#11121acc]/95 backdrop-blur-md">
        <p className="text-gray-400 font-bold mb-1.5">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} style={{ color: entry.color }} className="flex items-center gap-2 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: entry.color }}></span>
            {entry.name}: {new Intl.NumberFormat().format(entry.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const Users = ({ data, isLoading }) => {
  const { userGrowthTrend, userRetentionData } = data;

  return (
    <div className="space-y-6">
      {/* KPI Stats overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ChartCard 
          title="Daily Active Users vs New Registrations" 
          subtitle="Showing daily volume of active developer sessions and new account registrations"
          isLoading={isLoading}
        >
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={userGrowthTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.03)" vertical={false} />
              <XAxis dataKey="name" stroke="rgba(255, 255, 255, 0.3)" fontSize={9} tickLine={false} axisLine={false} />
              <YAxis stroke="rgba(255, 255, 255, 0.3)" fontSize={9} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                verticalAlign="top"
                align="right"
                iconSize={8}
                iconType="circle"
                wrapperStyle={{ fontSize: '9px', color: '#9ca3af', paddingBottom: '15px' }}
              />
              <Bar dataKey="ActiveUsers" fill="#00f2fe" radius={[4, 4, 0, 0]} name="Active Users" barSize={14} />
              <Bar dataKey="NewSignups" fill="#8a2be2" radius={[4, 4, 0, 0]} name="New Signups" barSize={8} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Customer Retention Cohort Metrics"
          subtitle="Percentage of user retention indexed over consecutive weeks"
          isLoading={isLoading}
        >
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={userRetentionData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ff007f" stopOpacity={0.15}/>
                  <stop offset="95%" stopColor="#ff007f" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.03)" vertical={false} />
              <XAxis dataKey="week" stroke="rgba(255, 255, 255, 0.3)" fontSize={9} tickLine={false} axisLine={false} />
              <YAxis 
                stroke="rgba(255, 255, 255, 0.3)" 
                fontSize={9} 
                tickLine={false} 
                axisLine={false}
                tickFormatter={(val) => `${val}%`}
              />
              <Tooltip 
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="glass-card p-3 rounded-xl border border-white/10 shadow-xl text-xxs font-medium bg-[#11121acc]/95 backdrop-blur-md">
                        <p className="text-gray-400 font-bold mb-1">{label}</p>
                        <p className="text-pink-400 font-bold">Retention: {payload[0].value}%</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Area type="monotone" dataKey="Rate" stroke="#ff007f" strokeWidth={2} fillOpacity={1} fill="url(#colorRate)" name="Retention Rate" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Demographics / Traffic Sources Card */}
      <div className="glass-card p-6 rounded-2xl border border-white/5">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-sm font-bold text-white tracking-wide font-display">User Demographics & Traffic Source</h3>
            <p className="text-[10px] text-gray-500 font-medium mt-0.5">Auditing marketing channels and acquisition conversions</p>
          </div>
          <div className="bg-white/[0.02] border border-white/5 px-2.5 py-1 rounded-lg text-gray-400 text-xxs font-bold uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles size={12} className="text-accentCyan" />
            <span>Audited Logs</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 rounded-xl bg-white/[0.01] border border-white/5">
            <div className="flex items-center justify-between mb-3 text-xxs font-semibold text-gray-400 uppercase tracking-wider">
              <span>Organic Traffic</span>
              <span className="text-accentCyan font-bold">54.5%</span>
            </div>
            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden mb-2">
              <div className="bg-accentCyan h-full rounded-full" style={{ width: '54.5%' }}></div>
            </div>
            <p className="text-[10px] text-gray-500 leading-relaxed font-medium">Direct search listings and Github portfolio referral links</p>
          </div>

          <div className="p-4 rounded-xl bg-white/[0.01] border border-white/5">
            <div className="flex items-center justify-between mb-3 text-xxs font-semibold text-gray-400 uppercase tracking-wider">
              <span>Paid Campaigns</span>
              <span className="text-accentBlue font-bold">28.2%</span>
            </div>
            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden mb-2">
              <div className="bg-accentBlue h-full rounded-full" style={{ width: '28.2%' }}></div>
            </div>
            <p className="text-[10px] text-gray-500 leading-relaxed font-medium">Developer search ads and sponsored placement items</p>
          </div>

          <div className="p-4 rounded-xl bg-white/[0.01] border border-white/5">
            <div className="flex items-center justify-between mb-3 text-xxs font-semibold text-gray-400 uppercase tracking-wider">
              <span>Direct Link & Other</span>
              <span className="text-accentPurple font-bold">17.3%</span>
            </div>
            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden mb-2">
              <div className="bg-accentPurple h-full rounded-full" style={{ width: '17.3%' }}></div>
            </div>
            <p className="text-[10px] text-gray-500 leading-relaxed font-medium">Direct URL visits, bookmark referrals, and resume links</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Users;

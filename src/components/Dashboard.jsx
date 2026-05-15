import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity } from 'lucide-react';
import GlassCard from './GlassCard';

const Dashboard = () => {
  const { data, totalBlocked } = useMemo(() => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today = new Date().getDay();
    const generatedData = [];
    let blockedSum = 0;

    for (let i = 6; i >= 0; i--) {
      let dayIndex = (today - i + 7) % 7;
      // Generate some realistic looking data for attempts and blocks
      const baseAttempts = 200 + Math.floor(Math.random() * 300);
      const blocked = baseAttempts - Math.floor(Math.random() * 50);
      blockedSum += blocked;
      
      generatedData.push({
        name: i === 0 ? 'Today' : days[dayIndex],
        attempts: baseAttempts,
        blocked: blocked,
      });
    }
    return { data: generatedData, totalBlocked: blockedSum };
  }, []);
  return (
    <GlassCard delay={0.4} className="col-span-full">
      <div className="flex items-center gap-3 mb-6">
        <Activity className="text-pink-400 w-8 h-8" />
        <h2 className="text-2xl font-bold">Threat Analytics</h2>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorAttempts" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-neon-blue)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="var(--color-neon-blue)" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorBlocked" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-neon-green)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="var(--color-neon-green)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="name" stroke="#4B5563" tick={{fill: '#9CA3AF'}} />
            <YAxis stroke="#4B5563" tick={{fill: '#9CA3AF'}} />
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
            <Tooltip 
              contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid #374151', borderRadius: '8px' }}
              itemStyle={{ color: '#E5E7EB' }}
            />
            <Area type="monotone" dataKey="attempts" stroke="var(--color-neon-blue)" fillOpacity={1} fill="url(#colorAttempts)" />
            <Area type="monotone" dataKey="blocked" stroke="var(--color-neon-green)" fillOpacity={1} fill="url(#colorBlocked)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      
      <div className="grid grid-cols-3 gap-4 mt-6">
        <div className="bg-black/40 p-4 rounded-xl border border-gray-800 text-center">
          <div className="text-2xl font-bold text-[var(--color-neon-blue)]">{totalBlocked.toLocaleString()}</div>
          <div className="text-xs text-gray-400 mt-1">Weekly Attacks Blocked</div>
        </div>
        <div className="bg-black/40 p-4 rounded-xl border border-gray-800 text-center">
          <div className="text-2xl font-bold text-pink-400">99.9%</div>
          <div className="text-xs text-gray-400 mt-1">System Security Score</div>
        </div>
        <div className="bg-black/40 p-4 rounded-xl border border-gray-800 text-center">
          <div className="text-2xl font-bold text-[var(--color-neon-green)]">Active</div>
          <div className="text-xs text-gray-400 mt-1">Real-time Monitoring</div>
        </div>
      </div>
    </GlassCard>
  );
};

export default Dashboard;

import React, { useMemo } from 'react';
import { Sun, Gauge, BatteryCharging, ShieldCheck, Activity, Database, BrainCircuit, LayoutDashboard, ChevronRight } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useSimulation } from '../data/simulation';
import { MetricCard } from '../components/ui/MetricCard';
import { ChartCard } from '../components/ui/ChartCard';

const baseChart = [
  {time:'06:00', generation:2.1, demand:4.9}, {time:'07:00',generation:2.6,demand:5.1},
  {time:'08:00',generation:3.1,demand:5.4}, {time:'09:00',generation:3.8,demand:5.7},
  {time:'10:00',generation:4.3,demand:5.9}, {time:'11:00',generation:4.7,demand:6.1},
  {time:'12:00',generation:5.0,demand:6.2}, {time:'13:00',generation:4.9,demand:6.4},
  {time:'14:00',generation:4.8,demand:6.5}, {time:'15:00',generation:4.6,demand:6.4},
  {time:'16:00',generation:4.3,demand:6.2}, {time:'17:00',generation:3.9,demand:6.0},
];

export const Overview: React.FC = () => {
  const { metrics, batterySoc, alerts } = useSimulation();
  
  const chart = useMemo(() => baseChart.map((x, i) =>
    i === baseChart.length - 1 ? {...x, generation: metrics.generation, demand: metrics.demand} : x
  ), [metrics]);

  const activeAlerts = alerts.filter(a => a.status === 'Active');

  return (
    <div className="page-overview">
      <section className="kpi-strip">
        <MetricCard 
          icon={<Sun/>} label="Renewable Generation" value={`${metrics.generation.toFixed(2)} MW`} 
          note="▲ 8.4% vs yesterday" status="good"
        />
        <MetricCard 
          icon={<Gauge/>} label="Grid Demand" value={`${metrics.demand.toFixed(2)} MW`} 
          note="● Normal operating range" status="neutral"
        />
        <MetricCard 
          icon={<BatteryCharging/>} label="Battery State" value={`${batterySoc.toFixed(1)}%`} 
          note={batterySoc < 20 ? '▼ Low Capacity' : '▲ Stable'} status={batterySoc < 20 ? 'warning' : 'good'}
        />
        <MetricCard 
          icon={<ShieldCheck/>} label="Grid Health" value="98.6%" 
          note={activeAlerts.length > 0 ? `${activeAlerts.length} Active Alerts` : '● Stable'} status={activeAlerts.length > 0 ? 'warning' : 'good'}
        />
      </section>

      <section className="overview-grid">
        <ChartCard 
          className="overview-chart"
          title="Generation vs Demand" subtitle="Last 12 hours" 
          action={<div className="chart-legend"><span className="legend-item"><i className="dot green"/>Generation</span><span className="legend-item"><i className="dot gray"/>Demand</span></div>}
        >
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chart} margin={{top:10, right:10, left:-20, bottom:0}}>
                <defs>
                  <linearGradient id="areaGreen" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2b7650" stopOpacity=".2"/>
                    <stop offset="100%" stopColor="#2b7650" stopOpacity="0"/>
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#e2e8e4" vertical={false} strokeDasharray="3 3"/>
                <XAxis dataKey="time" tick={{fontSize:10, fill:'#5a6b61'}} tickLine={false} axisLine={false} />
                <YAxis tick={{fontSize:10, fill:'#5a6b61'}} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{borderRadius:6, border:'1px solid #dce4e0', fontSize:12, boxShadow: '0 4px 12px rgba(0,0,0,0.05)'}} />
                <Area type="monotone" dataKey="generation" stroke="#2b7650" fill="url(#areaGreen)" strokeWidth={2}/>
                <Line type="monotone" dataKey="demand" stroke="#5a6b61" strokeWidth={2} dot={false}/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard className="overview-flow" title="System Data Flow" subtitle="Simulated pipeline architecture">
          <div className="flow-diagram">
            {[
              ['Sensors', Sun], 
              ['RTU / PLC', Activity], 
              ['SCADA', Database], 
              ['Rules', BrainCircuit], 
              ['Dashboard', LayoutDashboard]
            ].map(([name, Icon], i) => {
              const I = Icon as typeof Activity;
              return (
                <div className="flow-node" key={name as string}>
                  <div className="flow-icon"><I size={16}/></div>
                  <b>{name as string}</b>
                  {i < 4 && <ChevronRight className="flow-arrow" size={16}/>}
                </div>
              );
            })}
          </div>
        </ChartCard>
      </section>
    </div>
  );
};

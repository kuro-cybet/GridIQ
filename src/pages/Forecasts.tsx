import React, { useState } from 'react';
import { ChartCard } from '../components/ui/ChartCard';
import { Area, AreaChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, ReferenceLine } from 'recharts';
import { BrainCircuit, Cloud, Sun, Wind, ThermometerSun } from 'lucide-react';

const forecastData = [
  { time: '-6h', actual_gen: 4.2, actual_dem: 5.1, pred_gen: null, pred_dem: null },
  { time: '-4h', actual_gen: 4.8, actual_dem: 5.5, pred_gen: null, pred_dem: null },
  { time: '-2h', actual_gen: 5.1, actual_dem: 6.2, pred_gen: null, pred_dem: null },
  { time: 'NOW', actual_gen: 4.9, actual_dem: 6.5, pred_gen: 4.9, pred_dem: 6.5 },
  { time: '+2h', actual_gen: null, actual_dem: null, pred_gen: 5.4, pred_dem: 6.7 },
  { time: '+4h', actual_gen: null, actual_dem: null, pred_gen: 5.8, pred_dem: 7.0 },
  { time: '+6h', actual_gen: null, actual_dem: null, pred_gen: 4.2, pred_dem: 7.2 },
  { time: '+8h', actual_gen: null, actual_dem: null, pred_gen: 3.1, pred_dem: 6.5 },
  { time: '+10h', actual_gen: null, actual_dem: null, pred_gen: 1.5, pred_dem: 5.8 },
  { time: '+12h', actual_gen: null, actual_dem: null, pred_gen: 0.5, pred_dem: 4.9 },
];

export const Forecasts: React.FC = () => {
  const [horizon, setHorizon] = useState('12h');

  return (
    <div className="page-forecasts">
      <div className="forecasts-layout">
        <div className="forecasts-main">
          <ChartCard 
            title="Generation & Demand Forecast" 
            action={
              <div className="horizon-selector">
                <button className={horizon === '6h' ? 'active' : ''} onClick={() => setHorizon('6h')}>6 Hours</button>
                <button className={horizon === '12h' ? 'active' : ''} onClick={() => setHorizon('12h')}>12 Hours</button>
                <button className={horizon === '24h' ? 'active' : ''} onClick={() => setHorizon('24h')}>24 Hours</button>
                <button className={horizon === '7d' ? 'active' : ''} onClick={() => setHorizon('7d')}>7 Days</button>
              </div>
            }
          >
            <div className="large-forecast-chart">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={forecastData} margin={{top:20, right:20, left:-20, bottom:0}}>
                  <CartesianGrid stroke="#e2e8e4" vertical={false} strokeDasharray="3 3"/>
                  <XAxis dataKey="time" tick={{fontSize:10, fill:'#5a6b61'}} tickLine={false} axisLine={false} />
                  <YAxis tick={{fontSize:10, fill:'#5a6b61'}} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{borderRadius:6, border:'1px solid #dce4e0', fontSize:12}} />
                  <ReferenceLine x="NOW" stroke="#1d6b45" strokeDasharray="3 3" label={{ position: 'top', value: 'CURRENT', fill: '#1d6b45', fontSize: 10 }} />
                  
                  {/* Actuals */}
                  <Line type="monotone" dataKey="actual_gen" stroke="#2b7650" strokeWidth={3} dot={true} name="Actual Generation"/>
                  <Line type="monotone" dataKey="actual_dem" stroke="#5a6b61" strokeWidth={3} dot={true} name="Actual Demand"/>
                  
                  {/* Predictions */}
                  <Line type="monotone" dataKey="pred_gen" stroke="#4fbd7d" strokeWidth={2} strokeDasharray="5 5" dot={false} name="Predicted Generation"/>
                  <Line type="monotone" dataKey="pred_dem" stroke="#8fa398" strokeWidth={2} strokeDasharray="5 5" dot={false} name="Predicted Demand"/>
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="chart-legend centered mt-md">
              <span className="legend-item"><i className="dot green"/>Actual Gen</span>
              <span className="legend-item"><i className="dot gray"/>Actual Demand</span>
              <span className="legend-item"><i className="dot light-green dashed"/>Pred Gen</span>
              <span className="legend-item"><i className="dot light-gray dashed"/>Pred Demand</span>
            </div>
          </ChartCard>
        </div>

        <div className="forecasts-sidebar">
          <ChartCard title="AI Forecast Model">
            <div className="model-info">
              <div className="m-row">
                <BrainCircuit className="text-blue"/>
                <div>
                  <strong>Energy Forecast v4.2</strong>
                  <span>Active & Learning</span>
                </div>
              </div>
              <div className="m-stat mt-md">
                <span>Prediction Confidence</span>
                <strong>92.4%</strong>
              </div>
              <div className="m-stat">
                <span>Last Updated</span>
                <strong>Just now (Simulated)</strong>
              </div>
            </div>
          </ChartCard>

          <ChartCard title="Weather Factors" className="mt-md">
            <div className="weather-grid">
              <div className="w-box">
                <ThermometerSun size={18}/>
                <span>Temp</span>
                <strong>28°C</strong>
              </div>
              <div className="w-box">
                <Cloud size={18}/>
                <span>Cloud</span>
                <strong>42%</strong>
              </div>
              <div className="w-box">
                <Wind size={18}/>
                <span>Wind</span>
                <strong>14 km/h</strong>
              </div>
              <div className="w-box">
                <Sun size={18}/>
                <span>UV</span>
                <strong>High</strong>
              </div>
            </div>
          </ChartCard>
        </div>
      </div>
    </div>
  );
};

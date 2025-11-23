import React, { useMemo } from 'react';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  BarChart,
  Bar,
} from 'recharts';
import { DataPoint } from '../types';

interface ChartsSectionProps {
  data: DataPoint[];
}

const ChartsSection: React.FC<ChartsSectionProps> = ({ data }) => {
  
  const purchasedData = useMemo(() => data.filter(d => d.purchased === 1), [data]);
  const notPurchasedData = useMemo(() => data.filter(d => d.purchased === 0), [data]);

  // Prepare distribution data
  const ageDistribution = useMemo(() => {
      const bins = [20, 30, 40, 50, 60, 70];
      return bins.map((bin, i) => {
          const prev = i === 0 ? 0 : bins[i-1];
          const countYes = data.filter(d => d.age > prev && d.age <= bin && d.purchased === 1).length;
          const countNo = data.filter(d => d.age > prev && d.age <= bin && d.purchased === 0).length;
          return { ageGroup: `${prev}-${bin}`, Purchased: countYes, NotPurchased: countNo };
      });
  }, [data]);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Scatter Plot */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h2 className="text-lg font-semibold text-slate-800 mb-4">Age vs. Salary Classification</h2>
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.5} />
              <XAxis type="number" dataKey="age" name="Age" unit=" yrs" domain={['dataMin - 5', 'dataMax + 5']} />
              <YAxis type="number" dataKey="salary" name="Salary" unit="$" domain={[0, 'dataMax + 10000']} tickFormatter={(val) => `$${val/1000}k`} />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} />
              <Legend verticalAlign="top" height={36}/>
              <Scatter name="Purchased" data={purchasedData} fill="#10b981" shape="circle" />
              <Scatter name="Not Purchased" data={notPurchasedData} fill="#ef4444" shape="cross" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
        <p className="text-sm text-slate-500 mt-2 text-center">Green circles indicate customers who bought insurance. Red crosses indicate those who didn't.</p>
      </div>

      {/* Distribution Bar Chart */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h2 className="text-lg font-semibold text-slate-800 mb-4">Purchase Distribution by Age Group</h2>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={ageDistribution}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="ageGroup" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="Purchased" fill="#10b981" stackId="a" />
              <Bar dataKey="Not Purchased" fill="#ef4444" stackId="a" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default ChartsSection;
import React, { memo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { PriceChartProps } from '../types';

const PriceChart: React.FC<PriceChartProps> = ({ prices }) => {
  // Map prices to a data array for Recharts
  const data = prices.map((price, index) => ({ time: index, price }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 10, right: 20, bottom: 10, left: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0"/>
        <XAxis dataKey="time" stroke="#555" />
        <YAxis domain={['dataMin - 5', 'dataMax + 5']} stroke="#555" />
        <Tooltip />
        <Line type="monotone" dataKey="price" stroke="#1890ff" strokeWidth={2} dot={false} animationDuration={500}/>
      </LineChart>
    </ResponsiveContainer>
  );
};

export default memo(PriceChart);

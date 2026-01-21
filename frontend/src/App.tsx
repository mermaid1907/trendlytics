import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './styles/main.scss';

const App: React.FC = () => {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    const result = await axios.get('http://localhost:8080/api/analytics');
    setData(result.data);
  };

  useEffect(() => {
    const interval = setInterval(fetchData, 3000); 
  }, []);

  return (
    <div className="dashboard">
      <header>
        <h1>Trendlytics Dashboard</h1>
        <p>Real-time Data Platform Insights</p>
      </header>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="timestamp" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="value" stroke="#f27a1a" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default App;
// components/DistrictDashboard.jsx
import { useState, useEffect } from 'react';
import axios from 'axios';

export default function DistrictDashboard({ district }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get(`/api/mgnrega/${district}`).then(res => setData(res.data));
  }, [district]);

  return (
    <div className="grid gap-4 p-4">
      {data.map((monthData, idx) => (
        <div key={idx} className="bg-white shadow rounded p-4">
          <h2 className="text-xl font-bold">{monthData.month} {monthData.fin_year}</h2>
          <p>👨‍👩‍👧‍👦 Households Worked: {monthData.Total_Households_Worked}</p>
          <p>💰 Wages Paid: ₹{monthData.Total_Exp}</p>
          <p>🛠️ Works Completed: {monthData.Number_of_Completed_Works}</p>
          <p>📈 Avg Days of Work: {monthData.Average_days_of_employment_provided_per_Household}</p>
        </div>
      ))}
    </div>
  );
}
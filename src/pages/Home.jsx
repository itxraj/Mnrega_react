// src/pages/Home.jsx
import { useState, useEffect } from 'react';
import axios from 'axios';
import DistrictSelector from '../components/DistrictSelector';
import DashboardCard from '../components/DashboardCard';
import LanguageToggle from '../components/LanguageToggle';

export default function Home() {
  const [district, setDistrict] = useState('');
  const [records, setRecords] = useState([]);

  useEffect(() => {
    if (district) {
      axios.get(`/api/mgnrega/${district}`).then(res => setRecords(res.data));
    }
  }, [district]);

  return (
    <div className="p-4 max-w-xl mx-auto">
      <LanguageToggle />
      <h1 className="text-2xl font-bold mb-4">MGNREGA Dashboard</h1>
      <DistrictSelector onSelect={setDistrict} />
      {records.map((r, i) => <DashboardCard key={i} data={r} />)}
    </div>
  );
}
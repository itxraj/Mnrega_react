import React, { useMemo, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useTranslation } from "react-i18next";

function DistrictComparisonChart({ data, districtA, districtB }) {
  const { t } = useTranslation();

  const monthOrder = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];

  const [metric, setMetric] = useState("Total_Exp");

  const metrics = [
    { key: "Total_Exp", label: t("Total Expenditure (₹)") },
    { key: "Wages", label: t("Total Wages (₹)") },
    { key: "Persondays", label: t("Persondays Generated") },
    { key: "Total_Households_Worked", label: t("Households Worked") },
  ];

  // ✅ Format data for both districts
  const formattedData = useMemo(() => {
    const groupByDistrict = (districtName) => {
      const distData = data.filter(
        (d) =>
          d.district_name?.toLowerCase() === districtName?.toLowerCase()
      );

      const cleaned = {};
      distData.forEach((d) => {
        const m = d.month?.slice(0, 3);
        if (!m) return;
        if (!cleaned[m]) cleaned[m] = { month: m, count: 0, value: 0 };
        cleaned[m].value += parseFloat(d[metric] || 0);
        cleaned[m].count += 1;
      });

      return Object.values(cleaned).map((d) => ({
        month: d.month,
        [districtName]: d.value / d.count,
      }));
    };

    const aData = groupByDistrict(districtA);
    const bData = groupByDistrict(districtB);

    // ✅ Merge months from both districts
    const merged = {};
    [...aData, ...bData].forEach((row) => {
      if (!merged[row.month]) merged[row.month] = { month: row.month };
      if (row[districtA]) merged[row.month][districtA] = row[districtA];
      if (row[districtB]) merged[row.month][districtB] = row[districtB];
    });

    return Object.values(merged).sort(
      (a, b) => monthOrder.indexOf(a.month) - monthOrder.indexOf(b.month)
    );
  }, [data, districtA, districtB, metric]);

  if (!districtA || !districtB) {
    return (
      <p className="text-center text-gray-500">
        Please select two districts to compare.
      </p>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mt-8">
      <h2 className="text-center text-xl font-semibold text-green-700 mb-4">
        {t("District Comparison")} – {districtA} vs {districtB}
      </h2>

      <div className="flex justify-center mb-4">
        <label className="mr-2 font-medium text-gray-700">
          {t("Select Metric")}:
        </label>
        <select
          value={metric}
          onChange={(e) => setMetric(e.target.value)}
          className="border border-green-400 rounded-md px-2 py-1"
        >
          {metrics.map((m) => (
            <option key={m.key} value={m.key}>
              {m.label}
            </option>
          ))}
        </select>
      </div>

      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={formattedData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar
            dataKey={districtA}
            fill="#10b981"
            name={districtA}
            radius={[8, 8, 0, 0]}
          />
          <Bar
            dataKey={districtB}
            fill="#3b82f6"
            name={districtB}
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default DistrictComparisonChart;

import React, { useMemo, useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function PerformanceChart({ data }) {
  const { t, i18n } = useTranslation();
  const [showAll, setShowAll] = useState(false);
  const [chartType, setChartType] = useState("bar"); // 'bar' or 'line'
  const [selectedMetrics, setSelectedMetrics] = useState([
    "Total_Exp",
    "Wages",
  ]);

  // ✅ Rerender trigger when language changes
  const [langVersion, setLangVersion] = useState(0);
  useEffect(() => {
    const handleLangChange = () => setLangVersion((v) => v + 1);
    i18n.on("languageChanged", handleLangChange);
    return () => i18n.off("languageChanged", handleLangChange);
  }, [i18n]);

  // ✅ Metrics with translated labels
  const metrics = [
    { key: "Total_Exp", label: t("Total Expenditure (₹)") },
    { key: "Wages", label: t("Total Wages (₹)") },
    { key: "Persondays", label: t("Persondays Generated") },
    { key: "Total_Households_Worked", label: t("Households Worked") },
  ];

  const colors = ["#10b981", "#16a34a", "#3b82f6", "#f59e0b"];

  // ✅ Month order (localized labels)
  const monthOrder = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];

  const monthLabels = {
    en: {
      Jan: "Jan", Feb: "Feb", Mar: "Mar", Apr: "Apr",
      May: "May", Jun: "Jun", Jul: "Jul", Aug: "Aug",
      Sep: "Sep", Oct: "Oct", Nov: "Nov", Dec: "Dec",
    },
    hi: {
      Jan: "जनवरी", Feb: "फरवरी", Mar: "मार्च", Apr: "अप्रैल",
      May: "मई", Jun: "जून", Jul: "जुलाई", Aug: "अगस्त",
      Sep: "सितंबर", Oct: "अक्टूबर", Nov: "नवंबर", Dec: "दिसंबर",
    },
  };

  // ✅ Prepare and clean data
  const formattedData = useMemo(() => {
    const cleaned = {};

    data.forEach((d) => {
      const m = d.month?.slice(0, 3);
      if (!m) return;
      if (!cleaned[m]) cleaned[m] = { month: m, count: 0 };
      metrics.forEach((metric) => {
        cleaned[m][metric.key] =
          (cleaned[m][metric.key] || 0) + parseFloat(d[metric.key] || 0);
      });
      cleaned[m].count += 1;
    });

    return Object.values(cleaned)
      .map((d) => {
        const averaged = { month: d.month };
        metrics.forEach((metric) => {
          averaged[metric.key] = d[metric.key] / d.count;
        });
        return averaged;
      })
      .sort((a, b) => monthOrder.indexOf(a.month) - monthOrder.indexOf(b.month));
  }, [data, i18n.language]);

  const visibleData = showAll ? formattedData : formattedData.slice(0, 4);

  return (
    <div className="bg-white shadow-lg rounded-2xl p-6">
      {/* ✅ Translated chart title */}
      <h2 className="text-center text-xl font-semibold text-green-700 mb-4">
        {data[0]?.district_name
          ? `${data[0].district_name.toUpperCase()} ${t("District – Performance Overview")}`
          : t("District Performance Overview")}
      </h2>

      {/* ✅ Chart controls */}
      <div className="flex justify-between mb-4 flex-wrap gap-4">
        <div>
          <label className="font-semibold mr-2 text-gray-700">
            {t("Chart Type:")}
          </label>
          <select
            className="border rounded-md px-2 py-1"
            value={chartType}
            onChange={(e) => setChartType(e.target.value)}
          >
            <option value="bar">{t("Bar")}</option>
            <option value="line">{t("Line")}</option>
          </select>
        </div>

        <div>
          <label className="font-semibold text-gray-700 mr-2">
            {t("Metrics:")}
          </label>
          <select
            multiple
            className="border rounded-md px-2 py-1"
            value={selectedMetrics}
            onChange={(e) =>
              setSelectedMetrics(
                Array.from(e.target.selectedOptions, (opt) => opt.value)
              )
            }
          >
            {metrics.map((m) => (
              <option key={m.key} value={m.key}>
                {m.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ✅ Chart */}
      <ResponsiveContainer key={langVersion} width="100%" height={380}>
        {chartType === "bar" ? (
          <BarChart
            data={visibleData.map((d) => ({
              ...d,
              month: monthLabels[i18n.language][d.month] || d.month,
            }))}
            margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
            barCategoryGap="20%"
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip
              formatter={(value, name) => [
                value.toLocaleString(),
                metrics.find((x) => x.key === name)?.label || name,
              ]}
            />
            <Legend />
            {selectedMetrics.map((m, idx) => (
              <Bar
                key={m}
                dataKey={m}
                name={metrics.find((x) => x.key === m)?.label}
                fill={colors[idx % colors.length]}
                radius={[8, 8, 0, 0]}
              />
            ))}
          </BarChart>
        ) : (
          <LineChart
            data={visibleData.map((d) => ({
              ...d,
              month: monthLabels[i18n.language][d.month] || d.month,
            }))}
            margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip
              formatter={(value, name) => [
                value.toLocaleString(),
                metrics.find((x) => x.key === name)?.label || name,
              ]}
            />
            <Legend />
            {selectedMetrics.map((m, idx) => (
              <Line
                key={m}
                dataKey={m}
                name={metrics.find((x) => x.key === m)?.label}
                stroke={colors[idx % colors.length]}
                strokeWidth={2}
                dot={true}
              />
            ))}
          </LineChart>
        )}
      </ResponsiveContainer>

      {/* ✅ Toggle months */}
      {formattedData.length > 4 && (
        <div className="text-center mt-4">
          <button
            onClick={() => setShowAll(!showAll)}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl shadow-md transition"
          >
            {showAll ? t("Show Less Months") : t("Show All Months")}
          </button>
        </div>
      )}
    </div>
  );
}

export default PerformanceChart;

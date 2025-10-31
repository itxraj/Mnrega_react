import React, { useEffect, useState } from "react";
import Papa from "papaparse";
import Header from "./components/Header";
import SummaryCards from "./components/SummaryCards";
import PerformanceChart from "./components/PerformanceChart";
import DistrictComparisonChart from "./components/DistrictComparisonChart";
import "./i18n";
import { useTranslation } from "react-i18next";

// ✅ Helper function to clean and parse numbers safely
const parseNumber = (value) => {
  if (!value) return 0;
  return parseFloat(String(value).replace(/[^0-9.\-]/g, "")) || 0;
};

// ✅ Function to detect user’s district
const detectUserDistrict = async (districts, setSelectedDistrict) => {
  if (!navigator.geolocation) {
    console.warn("❌ Geolocation not supported by browser.");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const { latitude, longitude } = position.coords;
      console.log("📍 User location:", latitude, longitude);

      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
        );
        const data = await response.json();

        const district =
          data.address?.county ||
          data.address?.state_district ||
          data.address?.district ||
          data.address?.city ||
          "";

        console.log("🗺️ Detected district:", district);

        const match = districts.find((d) =>
          district.toLowerCase().includes(d.toLowerCase())
        );

        if (match) {
          console.log("✅ Auto-selected district:", match);
          setSelectedDistrict(match);
        } else {
          console.warn("⚠️ No matching district found in CSV data.");
        }
      } catch (error) {
        console.error("❌ Reverse geocoding failed:", error);
      }
    },
    (err) => {
      console.error("⚠️ Location permission denied:", err.message);
    }
  );
};

function App() {
  const [districts, setDistricts] = useState([]);
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedDistrictA, setSelectedDistrictA] = useState("");
  const [selectedDistrictB, setSelectedDistrictB] = useState("");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation();

  // 🧩 Load CSV
  useEffect(() => {
    const fetchCSV = async () => {
      setLoading(true);
      try {
        Papa.parse("/mgnrega_bihar.csv", {
          download: true,
          header: true,
          complete: (result) => {
            console.log("✅ CSV Loaded:", result.data.length, "records");

            const allData = result.data
              .filter(
                (r) =>
                  r.state_name?.toLowerCase().trim() === "bihar" &&
                  r.district_name
              )
              .map((r) => ({
                ...r,
                district_name: r.district_name?.trim() || "",
                month:
                  r.month?.trim()?.slice(0, 3)?.replace(/^([a-z])/, (m) =>
                    m.toUpperCase()
                  ) || "",
                Total_Exp: parseNumber(r.Total_Exp),
                Wages: parseNumber(r.Wages),
                Persondays: parseNumber(
                  r.Persondays_of_Central_Liability_so_far
                ),
                Households: parseNumber(r.Total_Households_Worked),
                Women_Persondays: parseNumber(r.Women_Persondays),
              }));

            const districtNames = [
              ...new Set(allData.map((r) => r.district_name).filter(Boolean)),
            ].sort();

            setDistricts(districtNames);
            setData(allData);

            console.log("✅ Sample row:", allData[0]);

            // 🟩 Detect user's district automatically
            detectUserDistrict(districtNames, setSelectedDistrict);
          },
        });
      } catch (err) {
        console.error("❌ Error loading CSV:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCSV();
  }, []);

  const filteredData = selectedDistrict
    ? data.filter(
        (r) =>
          r.district_name?.toLowerCase() === selectedDistrict.toLowerCase()
      )
    : [];

  const districtList = [...new Set(data.map((d) => d.district_name))].sort();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100">
      <Header />

      <div className="max-w-5xl mx-auto p-6">
        <h1 className="text-3xl font-bold text-center text-green-700 mb-6">
          {t("MGNREGA Bihar District Dashboard")}
        </h1>

        {/* ✅ District Dropdown */}
        <div className="flex justify-center mb-6">
          <select
            className="border border-green-400 rounded-xl px-4 py-2 w-72 shadow-sm focus:ring-2 focus:ring-green-500"
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
          >
            <option value="">{t("-- Select a District --")}</option>
            {districts.map((district, index) => (
              <option key={index} value={district}>
                {district}
              </option>
            ))}
          </select>
        </div>

        {/* ✅ Data Display */}
        {loading ? (
          <p className="text-center text-gray-500">{t("Loading CSV data...")}</p>
        ) : filteredData.length > 0 ? (
          <>
            <SummaryCards data={filteredData} />
            <PerformanceChart data={filteredData} />

            {/* 🟩 District Comparison Section */}
            <h2 className="text-xl font-semibold text-center mt-8 mb-4 text-green-700">
              {t("District-wise Comparison")}
            </h2>

            <div className="flex flex-col md:flex-row gap-4 my-4 justify-center items-center">
              <div>
                <label className="font-medium mr-2">{t("District A:")}</label>
                <select
                  value={selectedDistrictA}
                  onChange={(e) => setSelectedDistrictA(e.target.value)}
                  className="border px-3 py-2 rounded-md shadow-sm focus:ring-2 focus:ring-green-400"
                >
                  <option value="">{t("Select District")}</option>
                  {districtList.map((district) => (
                    <option key={district} value={district}>
                      {district}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-medium mr-2">{t("District B:")}</label>
                <select
                  value={selectedDistrictB}
                  onChange={(e) => setSelectedDistrictB(e.target.value)}
                  className="border px-3 py-2 rounded-md shadow-sm focus:ring-2 focus:ring-green-400"
                >
                  <option value="">{t("Select District")}</option>
                  {districtList.map((district) => (
                    <option key={district} value={district}>
                      {district}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {selectedDistrictA && selectedDistrictB ? (
              <DistrictComparisonChart
                data={data}
                districtA={selectedDistrictA}
                districtB={selectedDistrictB}
              />
            ) : (
              <p className="text-gray-600 text-center">
                {t("Please select two districts to compare.")}
              </p>
            )}
          </>
        ) : (
          <p className="text-center text-gray-500">
            {t("Select a district to view its performance data.")}
          </p>
        )}
      </div>
    </div>
  );
}

export default App;

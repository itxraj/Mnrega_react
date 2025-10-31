import React, { useMemo } from "react";
import { useTranslation } from "react-i18next";

function SummaryCards({ data }) {
  const { t } = useTranslation();

  // ✅ Compute totals
  const summary = useMemo(() => {
    if (!data.length) return {};

    const totalExp = data.reduce((sum, d) => sum + (d.Total_Exp || 0), 0);
    const totalWages = data.reduce((sum, d) => sum + (d.Wages || 0), 0);
    const totalPersondays = data.reduce((sum, d) => sum + (d.Persondays || 0), 0);
    const totalHouseholds = data.reduce((sum, d) => sum + (d.Households || 0), 0);
    const totalWomen = data.reduce((sum, d) => sum + (d.Women_Persondays || 0), 0);

    return {
      totalExp,
      totalWages,
      totalPersondays,
      totalHouseholds,
      totalWomen,
    };
  }, [data]);

  const cardStyle =
    "bg-white shadow-lg rounded-2xl p-4 flex flex-col justify-center items-center border-l-4";

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
      <div className={`${cardStyle} border-green-500`}>
        <h3 className="text-sm text-gray-500">{t("Total Expenditure (₹)")}</h3>
        <p className="text-xl font-semibold text-green-700">
          ₹{summary.totalExp?.toLocaleString(undefined, { maximumFractionDigits: 0 }) || 0}
        </p>
      </div>

      <div className={`${cardStyle} border-amber-500`}>
        <h3 className="text-sm text-gray-500">{t("Total Wages (₹)")}</h3>
        <p className="text-xl font-semibold text-amber-700">
          ₹{summary.totalWages?.toLocaleString(undefined, { maximumFractionDigits: 0 }) || 0}
        </p>
      </div>

      <div className={`${cardStyle} border-blue-500`}>
        <h3 className="text-sm text-gray-500">{t("Persondays Generated")}</h3>
        <p className="text-xl font-semibold text-blue-700">
          {summary.totalPersondays?.toLocaleString() || 0}
        </p>
      </div>

      <div className={`${cardStyle} border-purple-500`}>
        <h3 className="text-sm text-gray-500">{t("Households Worked")}</h3>
        <p className="text-xl font-semibold text-purple-700">
          {summary.totalHouseholds?.toLocaleString() || 0}
        </p>
      </div>

      <div className={`${cardStyle} border-pink-500`}>
        <h3 className="text-sm text-gray-500">{t("Women Persondays")}</h3>
        <p className="text-xl font-semibold text-pink-700">
          {summary.totalWomen?.toLocaleString() || 0}
        </p>
      </div>
    </div>
  );
}

export default SummaryCards;

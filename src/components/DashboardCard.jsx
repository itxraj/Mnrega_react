// src/components/DashboardCard.jsx
import { useTranslation } from 'react-i18next';

export default function DashboardCard({ data }) {
  const { t } = useTranslation();
  return (
    <div className="bg-white shadow-md rounded p-4 mb-4">
      <h2 className="text-lg font-bold">{data.month} {data.fin_year}</h2>
      <p>👨‍👩‍👧‍👦 {t('householdsWorked')}: {data.Total_Households_Worked}</p>
      <p>💰 {t('wagesPaid')}: ₹{data.Total_Exp}</p>
      <p>🛠️ {t('worksCompleted')}: {data.Number_of_Completed_Works}</p>
      <p>📈 {t('avgDays')}: {data.Average_days_of_employment_provided_per_Household}</p>
    </div>
  );
}
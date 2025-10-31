import React from 'react';
import { useTranslation } from 'react-i18next';

function DistrictSelector({ districts, selectedDistrict, onSelect }) {
  const { t } = useTranslation();

  return (
    <div className="p-4 flex flex-col items-center">
      <label className="text-lg font-medium mb-2">{t('selectDistrict')}</label>
      <select
        value={selectedDistrict}
        onChange={(e) => onSelect(e.target.value)}
        className="border rounded p-2 w-60"
      >
        <option value="">{t('selectDistrict')}</option>
        {districts.map((district) => (
          <option key={district} value={district}>
            {district}
          </option>
        ))}
      </select>
    </div>
  );
}

export default DistrictSelector;

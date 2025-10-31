import React from 'react';
import { useTranslation } from 'react-i18next';

function Header() {
  const { t, i18n } = useTranslation();

  return (
    <div className="flex justify-between items-center bg-green-600 text-white p-4 shadow-md">
      <h1 className="text-lg md:text-2xl font-semibold">{t('title')}</h1>
      <div>
        <label htmlFor="lang" className="mr-2">{t('language')}:</label>
    <select
  id="lang"
  onChange={(e) => i18n.changeLanguage(e.target.value)}
  className="text-black bg-white rounded-md px-2 py-1 shadow-sm focus:ring-2 focus:ring-green-300"
  value={i18n.language}
>
  <option value="en">English</option>
  <option value="hi">हिन्दी</option>
</select>

      </div>
    </div>
  );
}

export default Header;

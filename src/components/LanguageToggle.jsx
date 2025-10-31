// src/components/LanguageToggle.jsx
import { useTranslation } from 'react-i18next';

export default function LanguageToggle() {
  const { i18n } = useTranslation();
  return (
    <div className="flex gap-2">
      <button onClick={() => i18n.changeLanguage('en')} className="px-2 py-1 bg-blue-500 text-white rounded">English</button>
      <button onClick={() => i18n.changeLanguage('hi')} className="px-2 py-1 bg-green-500 text-white rounded">हिन्दी</button>
    </div>
  );
}
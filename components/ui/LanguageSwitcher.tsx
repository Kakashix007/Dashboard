"use client";

import { useLocale } from 'next-intl';

export default function LanguageSwitcher() {
  const currentLocale = useLocale();

  const handleLanguageChange = (loc: string) => {
    document.cookie = `NEXT_LOCALE=${loc}; path=/; max-age=31536000`;
    window.location.reload();
  };

  const languages = [
    { code: 'en', label: 'EN' },
    { code: 'fr', label: 'FR' },
    { code: 'ar', label: 'AR' }
  ];

  return (
    <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-900 p-0.5 rounded-md border border-border/50">
      {languages.map((lang) => {
        const isActive = currentLocale === lang.code;
        return (
          <button
            key={lang.code}
            onClick={() => handleLanguageChange(lang.code)}
            className={`px-2 py-1 text-[10px] font-bold rounded transition-all cursor-pointer ${
              isActive 
                ? "bg-gold text-slate-950 shadow-sm font-extrabold" 
                : "text-muted-foreground hover:text-foreground hover:bg-slate-200/50 dark:hover:bg-slate-800/50"
            }`}
          >
            {lang.label}
          </button>
        );
      })}
    </div>
  );
}

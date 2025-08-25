import { useState, useEffect, useRef } from "react";
import { FiGlobe } from "react-icons/fi";

const languages = [
  { code: "en", label: "English", flag: "🇺🇸" },
  { code: "es", label: "Español", flag: "🇪🇸" },
  { code: "zh", label: "中文", flag: "🇨🇳" },
];

export default function LanguageSelector({
  language,
  setLanguage,
  isScrolled,
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const handleSelect = (code) => {
    setLanguage(code);
    setOpen(false);
  };

  // cerrar si se hace clic afuera
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className={`relative `} ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-2 px-3 py-1 rounded-full border border-gray-300 transition cursor-pointer
    ${
      isScrolled
        ? "bg-white/20 backdrop-blur-md hover:bg-white/30"
        : "bg-white/40 backdrop-blur-md shadow-sm hover:bg-white/60"
    }`}
      >
        <FiGlobe className="w-5 h-5 text-gray-700" />
        <span>{language.toUpperCase()}</span>
      </button>

      {open && (
        <ul className="absolute mt-2 w-32 bg-white rounded-xl shadow-lg py-2 z-50">
          {languages.map((lang) => (
            <li
              key={lang.code}
              onClick={() => handleSelect(lang.code)}
              className="flex items-center gap-2 px-4 py-2 cursor-pointer hover:bg-purple-100 transition"
            >
              <span>{lang.flag}</span>
              <span>{lang.label}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

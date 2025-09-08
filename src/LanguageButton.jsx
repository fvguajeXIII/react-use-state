import React from "react";

function LanguageButton({ lang, isSelected, onClick }) {
  return (
    <button
      type="button"
      className={`btn ${isSelected ? 'btn-primary' : 'btn-outline-secondary'} fw-bold px-4 py-2`}
      onClick={() => onClick(lang)}
      style={{ minWidth: '100px' }}
    >
      {lang.title}
    </button>
  );
}

export default LanguageButton;

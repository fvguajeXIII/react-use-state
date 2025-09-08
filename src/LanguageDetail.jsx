import React from "react";

function LanguageDetail({ language }) {
  if (!language) {
    return (
      <div className="card shadow mx-auto" style={{ marginTop: '32px', maxWidth: '500px' }}>
        <div className="card-body text-center">
          <h2 className="card-title">Nessun linguaggio selezionato</h2>
        </div>
      </div>
    );
  }
  return (
    <div className="card shadow mx-auto" style={{ marginTop: '32px', maxWidth: '500px' }}>
      <div className="card-body">
        <h2 className="card-title">{language.title}</h2>
        <p className="card-text">{language.description}</p>
      </div>
    </div>
  );
}

export default LanguageDetail;

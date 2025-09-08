import { useState } from 'react';
import './App.css';
import languages from './languages';


function App() {
  // Stato per il linguaggio selezionato
  const [selected, setSelected] = useState(languages[0]);

  return (
    <div className="container">
      <h1>Linguaggi del Web</h1>
      <div className="button-list">
        {languages.map(lang => (
          <button
            key={lang.id}
            onClick={() => setSelected(lang)}
            style={{ margin: '0 8px', padding: '8px 16px', background: selected.id === lang.id ? '#61dafb' : '#eee', border: '1px solid #ccc', borderRadius: '4px', cursor: 'pointer' }}
          >
            {lang.title}
          </button>
        ))}
      </div>
      <div className="card" style={{ marginTop: '32px', padding: '24px', border: '1px solid #ddd', borderRadius: '8px', background: '#fff', maxWidth: '500px' }}>
        <h2>{selected.title}</h2>
        <p>{selected.description}</p>
      </div>
    </div>
  );
}

export default App

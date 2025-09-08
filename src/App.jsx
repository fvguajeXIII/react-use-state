import { useState } from 'react';
import languages from './languages';
import LanguageDetail from './LanguageDetail';
import LanguageButton from './LanguageButton';


function App() {
  // Stato per il linguaggio selezionato
  const [selected, setSelected] = useState(null);

  return (
    <div className="container py-5">
      <h1 className="mb-4 text-center bg-light">Learn Web Development</h1>
      <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
        {languages.map(lang => (
          <LanguageButton
            key={lang.id}
            lang={lang}
            isSelected={selected && selected.id === lang.id}
            onClick={setSelected}
          />
        ))}
      </div>
      <LanguageDetail language={selected} />
    </div>
  );
}

export default App

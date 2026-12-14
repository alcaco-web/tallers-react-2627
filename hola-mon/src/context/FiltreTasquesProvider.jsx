import { useEffect, useState } from 'react';
import { useTasques } from './TasquesContext';
import { FiltreTasquesContext } from './FiltreTasquesContext';

const CLAU_FILTRE = 'hola-mon.filtre';
const FILTRES_VALIDS = ['totes', 'pendents', 'fetes'];

function llegeixFiltre() {
  const guardat = localStorage.getItem(CLAU_FILTRE);

  if (!guardat) return 'totes';

  const valor = JSON.parse(guardat);
  return FILTRES_VALIDS.includes(valor) ? valor : 'totes';
}

export default function FiltreTasquesProvider({ children }) {
  const { tasques } = useTasques();
  const [filtre, setFiltre] = useState(llegeixFiltre);

  useEffect(() => {
    localStorage.setItem(CLAU_FILTRE, JSON.stringify(filtre));
  }, [filtre]);

  const pendents = tasques.filter((tasca) => !tasca.feta).length;
  const fetes = tasques.length - pendents;

  const tasquesFiltrades = tasques.filter((tasca) => {
    if (filtre === 'pendents') return !tasca.feta;
    if (filtre === 'fetes') return tasca.feta;
    return true;
  });

  let missatgeBuit = 'Encara no hi ha tasques. Afegeix-ne una.';

  if (tasques.length > 0 && filtre === 'pendents') {
    missatgeBuit = 'No hi ha tasques pendents. Bona feina!';
  } else if (tasques.length > 0 && filtre === 'fetes') {
    missatgeBuit = 'Encara no has marcat cap tasca com a feta.';
  }

  const value = {
    filtre,
    canviaFiltre: setFiltre,
    tasquesFiltrades,
    pendents,
    fetes,
    missatgeBuit,
  };

  return (
    <FiltreTasquesContext.Provider value={value}>
      {children}
    </FiltreTasquesContext.Provider>
  );
}
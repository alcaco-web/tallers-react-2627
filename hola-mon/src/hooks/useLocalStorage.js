import { useEffect, useState } from 'react';

export function useLocalStorage(clau, valorInicial, esValid = () => true) {
  const [valor, setValor] = useState(() => {
    try {
      const guardat = localStorage.getItem(clau);

      if (!guardat) return valorInicial;

      const dades = JSON.parse(guardat);
      return esValid(dades) ? dades : valorInicial;
    } catch {
      return valorInicial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(clau, JSON.stringify(valor));
    } catch {
      // L'aplicació continua funcionant en memòria si falla localStorage.
    }
  }, [clau, valor]);

  return [valor, setValor];
}
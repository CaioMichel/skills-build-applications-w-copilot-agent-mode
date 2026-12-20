import { useEffect, useState } from 'react';

export function useApiData(component, endpoint) {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    console.log(`${component} REST API endpoint:`, endpoint);
    fetch(endpoint)
      .then((response) => {
        if (!response.ok) throw new Error(`API returned ${response.status}`);
        return response.json();
      })
      .then((data) => {
        const records = Array.isArray(data) ? data : data.results || [];
        console.log(`${component} fetched data:`, records);
        setItems(records);
      })
      .catch((fetchError) => {
        console.error(`${component} fetch error:`, fetchError);
        setError(fetchError.message);
      });
  }, [component, endpoint]);

  return { items, error };
}

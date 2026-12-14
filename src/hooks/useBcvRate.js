import { useState, useEffect, useCallback } from 'react';
import { BRAND } from '../data/catalog';

const STORAGE_KEY = 'dolce_fiore_bcv_live_v1';

export function useBcvRate() {
  const [rate, setRate] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.rate > 0) return parsed.rate;
      }
    } catch {
      // Ignore storage errors
    }
    return BRAND.defaultBcvRate;
  });

  const [source, setSource] = useState('BCV Oficial');

  const fetchLiveRate = useCallback(async () => {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5000);
      const res = await fetch('https://ve.dolarapi.com/v1/dolares/oficial', {
        signal: controller.signal,
      });
      clearTimeout(timer);
      if (!res.ok) throw new Error('HTTP error');
      const data = await res.json();
      const liveValue = Number(data?.promedio);
      if (liveValue > 0) {
        setRate(liveValue);
        setSource('BCV Oficial (automática)');
        try {
          localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({ rate: liveValue, savedAt: Date.now() })
          );
        } catch {
          // Ignore storage errors
        }
      }
    } catch {
      // Keep last known live rate or fallback cleanly
    }
  }, []);

  useEffect(() => {
    fetchLiveRate();
  }, [fetchLiveRate]);

  return {
    rate,
    source,
  };
}

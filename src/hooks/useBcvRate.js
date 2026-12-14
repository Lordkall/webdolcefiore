import { useState, useEffect, useCallback } from 'react';
import { BRAND } from '../data/catalog';

const STORAGE_KEY = 'dolce_fiore_bcv_rate_v1';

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

  const [source, setSource] = useState('Referencia local');
  const [updatedAt, setUpdatedAt] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isManual, setIsManual] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return Boolean(parsed?.isManual);
      }
    } catch {
      // Ignore storage errors
    }
    return false;
  });

  const fetchLiveRate = useCallback(async (force = false) => {
    setLoading(true);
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
        setSource('BCV Oficial (en línea)');
        setUpdatedAt(data?.fechaActualizacion || new Date().toISOString());
        setIsManual(false);
        try {
          localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({ rate: liveValue, isManual: false, savedAt: Date.now() })
          );
        } catch {
          // Ignore storage errors
        }
        return true;
      }
    } catch {
      if (force) {
        setSource('Sin conexión · usando tasa guardada');
      }
    } finally {
      setLoading(false);
    }
    return false;
  }, []);

  useEffect(() => {
    if (!isManual) {
      fetchLiveRate(false);
    } else {
      setSource('Tasa BCV personalizada');
    }
  }, [fetchLiveRate, isManual]);

  const setManualRate = useCallback((newRate) => {
    const numeric = Number(String(newRate).replace(',', '.'));
    if (!Number.isFinite(numeric) || numeric <= 0) return false;
    setRate(numeric);
    setIsManual(true);
    setSource('Tasa BCV manual');
    setUpdatedAt(new Date().toISOString());
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ rate: numeric, isManual: true, savedAt: Date.now() })
      );
    } catch {
      // Ignore storage errors
    }
    return true;
  }, []);

  return {
    rate,
    source,
    updatedAt,
    loading,
    isManual,
    fetchLiveRate,
    setManualRate,
  };
}

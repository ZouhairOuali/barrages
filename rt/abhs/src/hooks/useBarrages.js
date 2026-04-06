import { useState, useEffect, useCallback } from 'react';
import { barrageService } from '../api/barrageService';

// Hook principal — liste + CRUD
export function useBarrages(params = {}) {
  const [barrages, setBarrages] = useState([]);
  const [meta,     setMeta]     = useState(null);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await barrageService.getAll(params);
      setBarrages(res.data);
      setMeta(res.meta);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(params)]);

  useEffect(() => { load(); }, [load]);

  const create = async data => {
    const res = await barrageService.create(data);
    await load();
    return res;
  };

  const update = async (id, data) => {
    const res = await barrageService.update(id, data);
    await load();
    return res;
  };

  const remove = async id => {
    const res = await barrageService.remove(id);
    await load();
    return res;
  };

  return { barrages, meta, loading, error, refetch: load, create, update, remove };
}

// Hook stats dashboard (KPIs + hist_bassin)
export function useStats() {
  const [stats,   setStats]   = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  useEffect(() => {
    barrageService.getStats()
      .then(setStats)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return { stats, loading, error };
}
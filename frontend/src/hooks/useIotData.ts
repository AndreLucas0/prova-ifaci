"use client";

import { useState, useEffect, useCallback } from "react";
import type { SensorData } from "@/types";

const API_BASE = "http://localhost:3001";
const POLL_INTERVAL_MS = 3000;

interface UseIotDataReturn {
  sensors: SensorData[];
  selectedSensor: SensorData | null;
  apiOnline: boolean;
  loading: boolean;
  lastUpdated: Date | null;
  selectSensor: (id: number) => void;
  clearSensor: () => void;
  refresh: () => void;
}

/**
 * Hook que consome GET /iot e GET /sensor/:id.
 * Polling a cada 3s para manter o dashboard atualizado.
 * Node-RED já cobre POST /newData e PUT /sensor/:id.
 */
export function useIotData(): UseIotDataReturn {
  const [sensors, setSensors] = useState<SensorData[]>([]);
  const [selectedSensor, setSelectedSensor] = useState<SensorData | null>(null);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [apiOnline, setApiOnline] = useState(false);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchAll = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/iot`);
      if (!res.ok) throw new Error("API error");
      const data: SensorData[] = await res.json();
      setSensors(data);
      setApiOnline(true);
      setLastUpdated(new Date());

      // Atualiza o sensor selecionado se houver um
      if (selectedId !== null) {
        const updated = data.find((s) => s.id === selectedId) ?? null;
        setSelectedSensor(updated);
      }
    } catch {
      setApiOnline(false);
    } finally {
      setLoading(false);
    }
  }, [selectedId]);

  const fetchSensor = useCallback(async (id: number) => {
    try {
      // A API usa índice de array em /sensor/:id, não o campo id
      // Buscamos da lista já carregada para consistência
      const res = await fetch(`${API_BASE}/iot`);
      if (!res.ok) throw new Error();
      const data: SensorData[] = await res.json();
      const found = data.find((s) => s.id === id) ?? null;
      setSelectedSensor(found);
    } catch {
      setSelectedSensor(null);
    }
  }, []);

  const selectSensor = useCallback(
    (id: number) => {
      setSelectedId(id);
      fetchSensor(id);
    },
    [fetchSensor]
  );

  const clearSensor = useCallback(() => {
    setSelectedId(null);
    setSelectedSensor(null);
  }, []);

  // Polling
  useEffect(() => {
    fetchAll();
    const interval = setInterval(fetchAll, POLL_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [fetchAll]);

  return {
    sensors,
    selectedSensor,
    apiOnline,
    loading,
    lastUpdated,
    selectSensor,
    clearSensor,
    refresh: fetchAll,
  };
}

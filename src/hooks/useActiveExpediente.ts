import { useState, useEffect } from 'react';
import { storage } from '../utils/storage';

const ACTIVE_EXPEDIENTE_KEY = 'activeExpedienteId';

export const useActiveExpediente = () => {
  const [activeExpedienteId, setActiveExpedienteIdState] = useState<string | null>(() => {
    const stored = storage.get(ACTIVE_EXPEDIENTE_KEY);
    return stored ? String(stored) : null;
  });

  useEffect(() => {
    // Escuchar cambios en localStorage hechos desde otras pestañas/componentes
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === ACTIVE_EXPEDIENTE_KEY) {
        setActiveExpedienteIdState(e.newValue ? JSON.parse(e.newValue) : null);
      }
    };

    // Custom event para la misma pestaña
    const handleLocalChange = (e: CustomEvent) => {
      setActiveExpedienteIdState(e.detail);
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('activeExpedienteChanged', handleLocalChange as EventListener);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('activeExpedienteChanged', handleLocalChange as EventListener);
    };
  }, []);

  const setActiveExpedienteId = (id: string | null) => {
    if (id) {
      storage.set(ACTIVE_EXPEDIENTE_KEY, id);
    } else {
      storage.remove(ACTIVE_EXPEDIENTE_KEY);
    }
    setActiveExpedienteIdState(id);
    
    // Disparar evento para otros componentes en la misma pestaña
    window.dispatchEvent(new CustomEvent('activeExpedienteChanged', { detail: id }));
  };

  return {
    activeExpedienteId,
    setActiveExpedienteId,
  };
};
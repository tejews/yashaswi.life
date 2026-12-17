'use client';

import type { JourneyState, QualityPrefs, QualityTier, Ritual } from '@/types';
import { type ReactNode, createContext, useCallback, useContext, useEffect, useState } from 'react';

const INITIAL_PREFS: QualityPrefs = {
  tier: 'high',
  soundEnabled: true,
  language: 'en',
  reducedMotion: false,
  highContrast: false,
};

const INITIAL_STATE: JourneyState = {
  threadPosition: 0,
  chambersVisited: [],
  ritualsCompleted: [],
  plantedTrees: [],
  legacyLetters: [],
  visitCount: 0,
  firstVisit: Date.now(),
  preferences: INITIAL_PREFS,
};

const STORAGE_KEY = 'yashaswi-journey-state';

function getInitialState(): JourneyState {
  if (typeof window === 'undefined') return INITIAL_STATE;

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return {
        ...INITIAL_STATE,
        ...parsed,
        preferences: { ...INITIAL_PREFS, ...parsed.preferences },
        visitCount: parsed.visitCount + 1,
      };
    }
  } catch {
    // Ignore parse errors
  }

  return {
    ...INITIAL_STATE,
    visitCount: 1,
    firstVisit: Date.now(),
  };
}

interface JourneyContextValue {
  state: JourneyState;
  updateThreadPosition: (position: number) => void;
  markChamberVisited: (chamberId: string) => void;
  completeRitual: (ritual: Ritual) => void;
  updatePreferences: (prefs: Partial<QualityPrefs>) => void;
  resetJourney: () => void;
}

const JourneyContext = createContext<JourneyContextValue | null>(null);

export function JourneyProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<JourneyState>(INITIAL_STATE);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const initial = getInitialState();
    setState(initial);

    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          setState((prev) => ({
            ...prev,
            ...parsed,
            preferences: { ...prev.preferences, ...parsed.preferences },
          }));
        } catch {
          // Ignore
        }
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  useEffect(() => {
    if (!isClient) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state, isClient]);

  const updateThreadPosition = useCallback((position: number) => {
    setState((prev) => ({ ...prev, threadPosition: Math.max(0, Math.min(1, position)) }));
  }, []);

  const markChamberVisited = useCallback((chamberId: string) => {
    setState((prev) => {
      if (prev.chambersVisited.includes(chamberId)) return prev;
      return { ...prev, chambersVisited: [...prev.chambersVisited, chamberId] };
    });
  }, []);

  const completeRitual = useCallback((ritual: Ritual) => {
    setState((prev) => {
      const exists = prev.ritualsCompleted.some(
        (r) => r.type === ritual.type && r.chamberId === ritual.chamberId
      );
      if (exists) return prev;
      return { ...prev, ritualsCompleted: [...prev.ritualsCompleted, ritual] };
    });
  }, []);

  const updatePreferences = useCallback((prefs: Partial<QualityPrefs>) => {
    setState((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, ...prefs },
    }));
  }, []);

  const resetJourney = useCallback(() => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(STORAGE_KEY);
    }
    setState({
      ...INITIAL_STATE,
      visitCount: state.visitCount + 1,
      firstVisit: state.firstVisit,
    });
  }, [state.visitCount, state.firstVisit]);

  // Always provide the context — even on the initial server render.
  // Before hydration the value is INITIAL_STATE, which matches the first
  // client render, so there is no hydration mismatch. Gating the provider
  // off on the server makes every useJourney() call in a child throw.
  return (
    <JourneyContext.Provider
      value={{
        state,
        updateThreadPosition,
        markChamberVisited,
        completeRitual,
        updatePreferences,
        resetJourney,
      }}
    >
      {children}
    </JourneyContext.Provider>
  );
}

export function useJourney() {
  const context = useContext(JourneyContext);
  if (!context) {
    throw new Error('useJourney must be used within a JourneyProvider');
  }
  return context;
}

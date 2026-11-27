import { useApp } from '../context/AppContext';
import type { Journey } from '../types';

/** Current journey, defaulting to birth before onboarding has chosen one. */
export function useJourney(): Journey {
  return useApp().profile.journey ?? 'birth';
}

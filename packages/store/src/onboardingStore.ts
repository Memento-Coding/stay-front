import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface OnboardingState {
  /** Indica si el usuario ya vio el onboarding introductorio. */
  hasSeenOnboarding: boolean;
  /** true cuando ya se rehidrató desde AsyncStorage. */
  hydrated: boolean;
  /** Marca el onboarding como visto (por defecto true). */
  setHasSeenOnboarding: (value?: boolean) => void;
  /** Restablece el estado de onboarding (útil para pruebas o depuración). */
  resetOnboarding: () => void;
}

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set) => ({
      hasSeenOnboarding: false,
      hydrated: false,

      setHasSeenOnboarding: (value = true) => set({ hasSeenOnboarding: value }),

      resetOnboarding: () => set({ hasSeenOnboarding: false }),
    }),
    {
      name: 'stay.onboarding',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ hasSeenOnboarding: state.hasSeenOnboarding }),
      onRehydrateStorage: () => {
        return () => {
          useOnboardingStore.setState({ hydrated: true });
        };
      },
    },
  ),
);

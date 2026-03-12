import { create } from 'zustand'

const useStore = create((set) => ({
  // Phase filter: which phases are visible
  activePhases: [1, 2, 3, 4],
  setActivePhases: (phases) => set({ activePhases: phases }),
  togglePhase: (phase) =>
    set((state) => {
      const has = state.activePhases.includes(phase)
      if (has && state.activePhases.length === 1) return state // Keep at least one
      return {
        activePhases: has
          ? state.activePhases.filter((p) => p !== phase)
          : [...state.activePhases, phase].sort(),
      }
    }),

  // View mode
  viewMode: 'realistic', // 'realistic' | 'conceptual'
  setViewMode: (mode) => set({ viewMode: mode }),
  toggleViewMode: () =>
    set((state) => ({
      viewMode: state.viewMode === 'realistic' ? 'conceptual' : 'realistic',
    })),

  // Selected building for info panel
  selectedBuilding: null,
  setSelectedBuilding: (building) => set({ selectedBuilding: building }),

  // Current scroll section
  currentSection: 0,
  setCurrentSection: (section) => set({ currentSection: section }),

  // 3D scene loaded
  sceneLoaded: false,
  setSceneLoaded: (loaded) => set({ sceneLoaded: loaded }),

  // Mobile menu
  menuOpen: false,
  setMenuOpen: (open) => set({ menuOpen: open }),
}))

export default useStore

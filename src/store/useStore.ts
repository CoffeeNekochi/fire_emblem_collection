import { create } from 'zustand'
import { Character } from '@/types'
import characterData from '@/data/characters.json'

interface StoreState {
  searchQuery: string
  characters: Character[]
  setSearchQuery: (query: string) => void
}

export const useStore = create<StoreState>((set) => ({
  searchQuery: '',
  characters: characterData.characters,
  setSearchQuery: (query) => set({ searchQuery: query }),
}))

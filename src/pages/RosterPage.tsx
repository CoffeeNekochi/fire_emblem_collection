import { CharacterCard } from '@/components/CharacterCard'
import { Input } from '@/components/ui/input'
import { useStore } from '@/store/useStore'
import { Search } from 'lucide-react'
import { useMemo } from 'react'

export default function RosterPage() {
  const searchQuery = useStore((state) => state.searchQuery)
  const setSearchQuery = useStore((state) => state.setSearchQuery)
  const characters = useStore((state) => state.characters)

  const filteredCharacters = useMemo(() => {
    if (!searchQuery) return characters
    const lowerQuery = searchQuery.toLowerCase()
    return characters.filter((char) =>
      char.name.toLowerCase().includes(lowerQuery) ||
      char.classes.initial.toLowerCase().includes(lowerQuery)
    )
  }, [characters, searchQuery])

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">角色名鑑</h1>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="搜尋角色..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {filteredCharacters.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-muted-foreground">找不到符合的角色。</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredCharacters.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>
      )}
    </div>
  )
}

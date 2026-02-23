import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Character } from '@/types'

interface CharacterCardProps {
  character: Character
}

export function CharacterCard({ character }: CharacterCardProps) {
  return (
    <Link to={`/character/${character.id}`}>
      <Card className="h-full hover:shadow-lg transition-shadow duration-200">
        <CardHeader className="flex flex-row items-center gap-4 pb-2">
          <img
            src={character.portraitUrl}
            alt={character.name}
            className="w-16 h-16 rounded-full object-cover border-2 border-primary"
          />
          <div>
            <CardTitle className="text-xl">{character.name}</CardTitle>
            <p className="text-sm text-muted-foreground">{character.classes.initial}</p>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2 mt-2">
            {character.classes.promotions.map((promoClass) => (
              <Badge key={promoClass} variant="secondary">
                {promoClass}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}

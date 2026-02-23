import { useParams, Link } from 'react-router-dom'
import { useStore } from '@/store/useStore'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ChevronLeft } from 'lucide-react'

export default function CharacterDetailPage() {
  const { id } = useParams()
  const characters = useStore((state) => state.characters)

  const character = characters.find((c) => c.id === id)

  if (!character) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <h1 className="text-2xl font-bold mb-4">找不到角色</h1>
        <Link to="/">
          <Button>返回列表</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Link to="/">
          <Button variant="ghost" size="sm">
            <ChevronLeft className="mr-2 h-4 w-4" />
            返回
          </Button>
        </Link>
        <h1 className="text-3xl font-bold tracking-tight">{character.name}</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (1/3) */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>角色資料</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center">
              <img
                src={character.portraitUrl}
                alt={character.name}
                className="w-48 h-48 rounded-full object-cover border-4 border-primary mb-4"
              />
              <div className="text-center space-y-2">
                <p className="font-semibold text-lg">{character.classes.initial}</p>
                <div className="text-sm text-muted-foreground">
                  轉職路線: {character.classes.promotions.join(', ')}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>初期能力</CardTitle>
              <CardDescription>等級 {character.baseStats.lv}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-y-2 text-sm">
                <div className="flex justify-between border-b pb-1"><span>HP</span><span className="font-mono">{character.baseStats.hp}</span></div>
                <div className="flex justify-between border-b pb-1"><span>STR</span><span className="font-mono">{character.baseStats.str}</span></div>
                <div className="flex justify-between border-b pb-1"><span>SKL</span><span className="font-mono">{character.baseStats.skl}</span></div>
                <div className="flex justify-between border-b pb-1"><span>SPD</span><span className="font-mono">{character.baseStats.spd}</span></div>
                <div className="flex justify-between border-b pb-1"><span>LCK</span><span className="font-mono">{character.baseStats.lck}</span></div>
                <div className="flex justify-between border-b pb-1"><span>DEF</span><span className="font-mono">{character.baseStats.def}</span></div>
                <div className="flex justify-between border-b pb-1"><span>RES</span><span className="font-mono">{character.baseStats.res}</span></div>
                <div className="flex justify-between border-b pb-1"><span>CON</span><span className="font-mono">{character.baseStats.con}</span></div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>戰術評價</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed">{character.evaluation}</p>
            </CardContent>
          </Card>
        </div>

        {/* Right Column (2/3) */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="h-96 flex items-center justify-center border-dashed">
            <div className="text-center text-muted-foreground">
              <p className="text-lg font-medium">成長率雷達圖</p>
              <p className="text-sm">即將推出</p>
            </div>
          </Card>

          <Card className="h-64 flex items-center justify-center border-dashed">
            <div className="text-center text-muted-foreground">
              <p className="text-lg font-medium">戰力預測</p>
              <p className="text-sm">即將推出</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

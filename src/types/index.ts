export interface Character {
  id: string
  name: string
  portraitUrl: string
  tier: string
  classes: {
    initial: string
    promotions: string[]
  }
  baseStats: {
    lv: number
    hp: number
    str: number
    skl: number
    spd: number
    lck: number
    def: number
    res: number
    con: number
  }
  growthRates: {
    hp: number
    str: number
    skl: number
    spd: number
    lck: number
    def: number
    res: number
  }
  evaluation: string
}

export interface CharacterData {
  characters: Character[]
}

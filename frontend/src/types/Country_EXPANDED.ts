import type { Country } from "./Country.ts"

export interface Country_EXPANDED extends Country{
	independent: boolean
	unionMember: boolean
	subregion: string
	landlocked: bool
	latlng: number[]
	borders: string[]
}


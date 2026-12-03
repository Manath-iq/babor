import type { DirectionId } from './salon'

export const homeUrl = import.meta.env.BASE_URL
export const imageUrl = (name: string) => `${homeUrl}images/${name}`
export const serviceUrl = (id: DirectionId) => `${homeUrl}services/${id}/`

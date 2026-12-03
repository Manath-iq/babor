import type { DirectionId } from './salon'
import type { PageId } from './pages'

export const homeUrl = import.meta.env.BASE_URL
export const imageUrl = (name: string) => `${homeUrl}images/${name}`
export const serviceUrl = (id: DirectionId) => `${homeUrl}services/${id}/`
export const pageUrl = (id: PageId) => `${homeUrl}${id}/`

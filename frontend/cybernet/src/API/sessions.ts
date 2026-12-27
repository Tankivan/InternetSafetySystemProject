import { GameSessionAPI } from './BackendImplementation'
import type { GameMode } from '../types/models'

import { UserAPI } from './BackendImplementation'

export const usersApi = new UserAPI()

// Единственный экземпляр API-класса на всё приложение
export const sessionsApi = new GameSessionAPI()

export const gameModeNumber: Record<GameMode, number> = {
    story: 1,
    minigame: 2,
    time: 3,
}

// Сложность из настроек в число
export const difficultyNumber: Record<string, number> = {
    easy: 1,
    medium: 2,
    hard: 3,
}

export function formatCompletionTime(ms: number): string {
    const totalSeconds = Math.floor(ms / 1000)
    const h = Math.floor(totalSeconds / 3600).toString().padStart(2, '0')
    const m = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, '0')
    const s = (totalSeconds % 60).toString().padStart(2, '0')
    const micro = ((ms % 1000) * 1000).toString().padStart(6, '0')
    return `${h}:${m}:${s}.${micro}`
}

// Обратное преобразование — для чтения рекордов из БД
export function completionTimeToSeconds(time: string): number {
    const p = time.split(':').map(Number)
    return (p[0] || 0) * 3600 + (p[1] || 0) * 60 + (p[2] || 0)
}
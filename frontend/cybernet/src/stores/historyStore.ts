import { defineStore } from "pinia"
import { ref } from "vue"

export interface Attempt {
    id: number
    date: string
    mode: string
    result: string
    score: number
    errors: number
    time: string
    role: string
    levelsCompleted: number
}

const STORAGE_KEY = 'game-history'

export const useHistoryStore = defineStore('history', () => {
    const attempts = ref<Attempt[]>([])

    function load() {
        const raw = localStorage.getItem(STORAGE_KEY)
        if (raw) {
            try {
                attempts.value = JSON.parse(raw)
            } catch (e) {
                console.error('Ошибка загрузки истории', e)
            }
        }
    }

    function save() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(attempts.value))
    }

    function addAttempt(data: Omit<Attempt, 'id' | 'date'>) {
        const lastId = attempts.value.length > 0
            ? Math.max(...attempts.value.map(a => a.id))
            : 0
        const newAttempt: Attempt = {
            id: lastId + 1,
            date: new Date().toLocaleDateString('ru-RU'),
            ...data
        }
        attempts.value.unshift(newAttempt)
        save()
    }

    function getTotalScore() {
        return attempts.value.reduce((sum, a) => sum + a.score, 0)
    }

    function getTotalErrors() {
        return attempts.value.reduce((sum, a) => sum + a.errors, 0)
    }

    function getCompletedLevels() {
        return attempts.value.reduce(
            (sum, a) => sum + (a.levelsCompleted ?? 1),
            0
        )
    }

    function getRecentAttempts(count: number = 5) {
        return attempts.value.slice(0, count)
    }

    load()

    return {
        attempts,
        addAttempt,
        getTotalScore,
        getTotalErrors,
        getCompletedLevels,
        getRecentAttempts
    }
})
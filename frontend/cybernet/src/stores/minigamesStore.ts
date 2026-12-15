import { defineStore } from 'pinia'
import { ref } from 'vue'

export type MinigameStatus = 'notstarted' | 'inprogress' | 'done'

export interface MinigameProgress {
    status: MinigameStatus
    score: number
}

const STORAGE_KEY = 'minigames-progress'

export const useMinigamesStore = defineStore('minigames', () => {
    const progress = ref<Record<number, MinigameProgress>>({})

    function save() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress.value))
    }

    function load() {
        // TODO: backend — загружать прогресс с сервера вместо localStorage
        const raw = localStorage.getItem(STORAGE_KEY)
        if (!raw) return
        try {
            progress.value = JSON.parse(raw)
        } catch {
            progress.value = {}
        }
    }

    function getStatus(id: number): MinigameStatus {
        return progress.value[id]?.status ?? 'notstarted'
    }

    function getScore(id: number): number {
        return progress.value[id]?.score ?? 0
    }

    function setInProgress(id: number) {
        if (getStatus(id) === 'notstarted') {
            progress.value[id] = { status: 'inprogress', score: 0 }
            save()
        }
    }

    function finish(id: number, score: number) {
        // TODO: backend — сохранить результат на сервер
        progress.value[id] = { status: 'done', score }
        save()
    }

    load()

    return { progress, getStatus, getScore, setInProgress, finish }
})
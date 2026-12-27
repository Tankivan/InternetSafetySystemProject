import { defineStore } from "pinia"
import { computed, ref } from "vue"
import type { GameMode, UserRole } from "../types/models"
import { scenarios } from "../data/scenarios"
import { usersApi } from "../API/users"
import { useSettingsStore } from "./settingsStore"

const USER_ID_KEY = 'user-id'                              // <-- добавлено

export const useUserStore = defineStore('user', () => {
    const role = ref<UserRole | null>(null)
    const mode = ref<GameMode | null>(null)
    const userName = ref<string>('Игрок')
    const errorsCount = ref<number>(0)
    const startTime = ref<number>(0)
    const completionTime = ref<string>('00:00:00')
    const currentLevel = ref<number>(1)
    const userId = ref<number | null>(null)

    const totalLevels = computed(() => {
        if (!role.value)
            return 0
        return scenarios.filter(s => s.role === role.value).length
    })

    function setRole(newRole: UserRole){
        role.value = newRole
        currentLevel.value = 1

        // <-- сбрасываем предыдущего пользователя при смене роли
        if (userId.value !== null) {
            userId.value = null
            localStorage.removeItem(USER_ID_KEY)
        }
    }

    function setMode(newMode: GameMode){
        mode.value = newMode
    }

    function setUserName(name: string){
        userName.value = name
    }

    function addError() {
        errorsCount.value++
    }

    function nextLevel() {
        currentLevel.value++
    }

    function resetLevel() {
        currentLevel.value = 1
    }

    function startGameTimer() {
        errorsCount.value = 0
        currentLevel.value = 1
        startTime.value = Date.now()
    }

    function stopGameTimer() {
        if (startTime.value === 0)
            return
        const endTime = Date.now()
        const diff = endTime - startTime.value

        const seconds = Math.floor(diff / 1000)
        const h = Math.floor(seconds / 3600).toString().padStart(2, '0')
        const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0')
        const s = (seconds % 60).toString().padStart(2, '0')

        completionTime.value = `${h}:${m}:${s}`
    }

    async function createUserOnBackend() {
        if (userId.value !== null) return          // уже создан — не дублируем
        if (!role.value) return                    // роль ещё не выбрана

        const settingsStore = useSettingsStore()

        // <-- очистка имени от управляющих символов и лишних пробелов
        const cleanName = settingsStore.userName
            .replace(/[\u0000-\u001F\u007F]/g, '')
            .trim()
            .slice(0, 20) || 'Игрок'

        const data = await usersApi.POST('/users/', {
            user_name: cleanName,
            role: role.value,
            rank: 'novice',
        })

        const id = data?.user_id ?? data?.id
        if (typeof id === 'number') {
            userId.value = id
            localStorage.setItem(USER_ID_KEY, String(id))     // <-- сохраняем
        }
    }

    function reset() {
        role.value = null
        mode.value = null
        userName.value = 'Игрок'
        currentLevel.value = 1
        userId.value = null
        localStorage.removeItem(USER_ID_KEY)
    }

    // <-- восстановление userId при загрузке
    const savedId = localStorage.getItem(USER_ID_KEY)
    if (savedId) userId.value = Number(savedId)

    return {
        role,
        mode,
        userName,
        setRole,
        setMode,
        setUserName,
        reset,
        errorsCount,
        completionTime,
        currentLevel,
        totalLevels,
        addError,
        startGameTimer,
        stopGameTimer,
        nextLevel,
        resetLevel,
        userId,
        createUserOnBackend,
    }
})
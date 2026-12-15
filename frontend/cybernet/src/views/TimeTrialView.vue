<template>
    <div class="trial-page">
        <header class="page-header">
            <h1 class="title">Испытание на время</h1>
            <button class="pill-btn" @click="$router.push('/')">Меню</button>
        </header>

        <!-- Экран подготовки -->
        <div v-if="!started" class="setup">
            <div class="timer-box">{{ formatTime(startSeconds) }}</div>
            <p class="records">Лучшее время: {{ bestTimeText }} | Рекорд: {{ record }} очков</p>

            <div class="difficulty-row">
                <span class="diff-label">Сложность:</span>
                <button
                    v-for="(d, i) in difficulties"
                    :key="d"
                    class="diff-pill"
                    :class="{ active: level === i + 1 }"
                    @click="level = i + 1"
                >{{ d }}</button>
            </div>

            <button class="pill-btn big" @click="start">Начать испытание</button>
        </div>

        <!-- Экран игры -->
        <div v-else class="game">
            <div class="timer-box" :class="{ danger: secondsLeft <= 15 }">
                {{ formatTime(secondsLeft) }}
            </div>
            <p class="progress">
                Вопрос {{ currentIndex + 1 }} из {{ questions.length }} • Очки: {{ score }}
            </p>
            <div class="situation">{{ current?.situation }}</div>
            <div class="variants">
                <button
                    v-for="(v, i) in current?.variants"
                    :key="i"
                    class="variant-btn"
                    @click="answer(i)"
                >{{ v.text }}</button>
            </div>
        </div>

        <button class="pill-btn bottom-right" @click="$router.back()">Назад</button>
    </div>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { scenarios } from '../data/scenarios'
import { useUserStore } from '../stores/userStore'

const router = useRouter()
const userStore = useUserStore()

const difficulties = ['10-14 лет', '15-18 лет', '18+', '60+']
const startSeconds = 90

const level = ref(1)
const started = ref(false)
const secondsLeft = ref(startSeconds)
const currentIndex = ref(0)
const score = ref(0)
let interval: ReturnType<typeof setInterval> | null = null
// TODO: backend — получить лучшее время и рекорд
const bestTime = ref<number | null>(loadNumber('timetrial-best'))
const record = ref<number>(loadNumber('timetrial-record') ?? 0)

const questions = computed(() => {
    const filtered = scenarios.filter(
        s => s.role === userStore.role && s.level === level.value
    )
    return filtered.length > 0 ? filtered : scenarios
})

const current = computed(() => questions.value[currentIndex.value])

const bestTimeText = computed(() =>
    bestTime.value !== null ? formatTime(bestTime.value) : '--:--'
)

function loadNumber(key: string): number | null {
    const raw = localStorage.getItem(key)
    return raw !== null ? Number(raw) : null
}

function formatTime(total: number): string {
    const m = Math.floor(total / 60).toString().padStart(2, '0')
    const s = (total % 60).toString().padStart(2, '0')
    return `${m}:${s}`
}

function start() {
    started.value = true
    secondsLeft.value = startSeconds
    currentIndex.value = 0
    score.value = 0
    userStore.startGameTimer()          // сбрасывает ошибки и запускает замер времени
    interval = setInterval(() => {
        secondsLeft.value--
        if (secondsLeft.value <= 0) finish(false)
    }, 1000)
}

function answer(variantIndex: number) {
    const q = current.value
    if (!q) return
    if (q.variants[variantIndex].correct) {
        score.value += 100
    } else {
        userStore.addError()            // ошибка попадёт в errorsCount
    }
    currentIndex.value++
    if (currentIndex.value >= questions.value.length) finish(true)
}

function finish(completed: boolean) {
    if (interval) clearInterval(interval)
    interval = null

    userStore.stopGameTimer()           // время попадёт в completionTime

    const timeUsed = startSeconds - Math.max(0, secondsLeft.value)
    // TODO: backend — отправить результат испытания
    
    // Рекорды испытания храним отдельно в localStorage
    if (completed) {
        if (bestTime.value === null || timeUsed < bestTime.value) {
            bestTime.value = timeUsed
            localStorage.setItem('timetrial-best', String(timeUsed))
        }
    }
    if (score.value > record.value) {
        record.value = score.value
        localStorage.setItem('timetrial-record', String(score.value))
    }

    router.push('/result')
}

onUnmounted(() => {
    if (interval) clearInterval(interval)
})
</script>

<style scoped>
.trial-page {
    min-height: 100vh;
    background: #f5f5f7;
    font-family: Arial, sans-serif;
    padding: 40px 60px 100px 60px;
    position: relative;
    box-sizing: border-box;
}

.page-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 40px;
}

.title {
    font-size: 48px;
    font-weight: 700;
    margin: 0;
    color: #000;
}

.setup, .game {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 35px;
    max-width: 900px;
    margin: 0 auto;
}

.timer-box {
    border: 2px solid #000;
    background: #fff;
    font-size: 90px;
    padding: 30px 80px;
    letter-spacing: 4px;
}

.timer-box.danger {
    color: #c00000;
    border-color: #c00000;
}

.records {
    font-size: 26px;
    font-style: italic;
    margin: 0;
}

.difficulty-row {
    display: flex;
    align-items: center;
    gap: 20px;
    flex-wrap: wrap;
}

.diff-label {
    font-size: 28px;
    font-weight: 700;
    font-style: italic;
}

.diff-pill {
    border: 2px solid #000;
    border-radius: 999px;
    background: transparent;
    font-size: 24px;
    font-family: inherit;
    padding: 10px 24px;
    cursor: pointer;
}

.diff-pill.active::before {
    content: '•';
    margin-right: 6px;
}

.progress {
    font-size: 26px;
    font-style: italic;
    margin: 0;
}

.situation {
    border: 2px solid #000;
    background: #fff;
    font-size: 30px;
    padding: 30px 40px;
    width: 100%;
    box-sizing: border-box;
}

.variants {
    display: flex;
    flex-direction: column;
    gap: 18px;
    width: 100%;
}

.variant-btn {
    border: 2px solid #000;
    background: #fff;
    font-size: 26px;
    font-family: inherit;
    text-align: left;
    padding: 18px 25px;
    cursor: pointer;
    transition: transform 0.2s;
}

.variant-btn:hover {
    transform: translateX(15px);
}

.pill-btn {
    background: #111;
    color: #fff;
    border: none;
    border-radius: 999px;
    padding: 12px 34px;
    font-size: 24px;
    font-family: inherit;
    cursor: pointer;
    transition: opacity 0.2s;
}

.pill-btn.big {
    font-size: 28px;
    padding: 16px 44px;
}

.pill-btn:hover {
    opacity: 0.75;
}

.bottom-right {
    position: absolute;
    bottom: 40px;
    right: 60px;
}
.timer-box { color: #000; }
.records { color: #000; }
.diff-label { color: #000; }
.diff-pill { color: #000; }
.progress { color: #000; }
.situation { color: #000; }
.variant-btn { color: #000; }
.timer-box.danger { color: #c00000; }
</style>
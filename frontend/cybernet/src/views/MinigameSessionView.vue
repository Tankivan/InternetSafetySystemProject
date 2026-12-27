<template>
    <div class="session-page" v-if="game">
        <header class="page-header">
            <h1 class="title">{{ game.title }}</h1>
            <button class="pill-btn" @click="exit">Выйти</button>
        </header>

        <!-- ПОИСК УГРОЗ -->
        <div v-if="game.data.type === 'find'" class="game-area">
            <p class="instruction">Отметь все опасные элементы, затем нажми «Готово».</p>
            <div class="cards-grid">
                <button
                    v-for="item in game.data.items"
                    :key="item.id"
                    class="card"
                    :class="{ selected: selectedIds.includes(item.id) }"
                    @click="toggleSelect(item.id)"
                >{{ item.text }}</button>
            </div>
            <button class="pill-btn" @click="finishFind">Готово</button>
        </div>

        <!-- СОРТИРОВКА / ССЫЛКИ -->
        <div v-else-if="game.data.type === 'classify'" class="game-area">
            <p class="instruction">Элемент {{ currentIndex + 1 }} из {{ game.data.items.length }}</p>
            <div class="classify-box">{{ currentItem?.text }}</div>
            <div class="classify-buttons">
                <button class="pill-btn" @click="answerClassify(true)">{{ game.data.labelDanger }}</button>
                <button class="pill-btn light" @click="answerClassify(false)">{{ game.data.labelSafe }}</button>
            </div>
        </div>

        <!-- ПРОПУСКИ -->
        <div v-else class="game-area">
            <div v-for="s in game.data.sentences" :key="s.id" class="blank-row">
                <span class="blank-text">{{ s.before }}</span>
                <span class="blank-options">
                    <button
                        v-for="(opt, i) in s.options"
                        :key="i"
                        class="opt-btn"
                        :class="{ chosen: blankAnswers[s.id] === i }"
                        @click="blankAnswers[s.id] = i"
                    >{{ opt }}</button>
                </span>
                <span class="blank-text">{{ s.after }}</span>
            </div>
            <button class="pill-btn" @click="finishBlanks">Проверить</button>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { minigames } from '../data/minigames'
import { useMinigamesStore } from '../stores/minigamesStore'
import { useUserStore } from '../stores/userStore'
import { useSettingsStore } from '../stores/settingsStore'
import {
    sessionsApi,
    gameModeNumber,
    difficultyNumber,
    formatCompletionTime,
} from '../API/sessions'

const userStore = useUserStore()
const settingsStore = useSettingsStore()

const route = useRoute()
const router = useRouter()
const store = useMinigamesStore()

let startMs = 0

const gameId = Number(route.params.id)
const game = minigames.find(g => g.id === gameId)

const selectedIds = ref<number[]>([])
const currentIndex = ref(0)
const correctCount = ref(0)
const blankAnswers = reactive<Record<number, number>>({})

onMounted(() => {
    if (game) store.setInProgress(game.id)
    startMs = Date.now()
    // TODO: backend — загрузить задания игры по id
})

const currentItem = computed(() => {
    if (game?.data.type === 'classify') {
        return game.data.items[currentIndex.value]
    }
    return null
})

function toggleSelect(id: number) {
    const i = selectedIds.value.indexOf(id)
    if (i >= 0) selectedIds.value.splice(i, 1)
    else selectedIds.value.push(id)
}

function finishFind() {
    if (game?.data.type !== 'find') return
    let score = 0
    for (const item of game.data.items) {
        const marked = selectedIds.value.includes(item.id)
        if (item.threat && marked) score += 100
        if (!item.threat && marked) score -= 50
    }
    done(Math.max(0, score))
}

function answerClassify(answerDanger: boolean) {
    if (game?.data.type !== 'classify') return
    const item = game.data.items[currentIndex.value]
    if (item.dangerous === answerDanger) correctCount.value++
    currentIndex.value++
    if (currentIndex.value >= game.data.items.length) {
        done(correctCount.value * 100)
    }
}

function finishBlanks() {
    if (game?.data.type !== 'blanks') return
    let score = 0
    for (const s of game.data.sentences) {
        if (blankAnswers[s.id] === s.correct) score += 100
    }
    done(score)
}

// <-- изменено: async + отправка сессии с user_id
async function done(score: number) {
    if (!game) return

    await sessionsApi.POST('/sessions/', {
        user_id: userStore.userId ?? undefined,
        game_mode: gameModeNumber.minigame,
        level_id: game.id,
        difficulty: difficultyNumber[settingsStore.difficulty] ?? 2,
        location: 'мини-игра',
        result: 1,
        completion_time: formatCompletionTime(Date.now() - startMs),
        error_count: userStore.errorsCount,
        score,
        achievements: '',
    })

    store.finish(game.id, score)
    exit()
}

function exit() {
    router.push('/minigame')
}
</script>

<style scoped>
.session-page {
    min-height: 100vh;
    background: #f5f5f7;
    font-family: Arial, sans-serif;
    padding: 40px 60px;
    box-sizing: border-box;
}

.page-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 50px;
}

.title {
    font-size: 44px;
    font-weight: 700;
    margin: 0;
    color: #000;
}

.game-area {
    max-width: 1000px;
    display: flex;
    flex-direction: column;
    gap: 35px;
}

.instruction {
    font-size: 28px;
    font-style: italic;
    margin: 0;
}

/* Поиск угроз */
.cards-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
}

.card {
    border: 2px solid #000;
    background: #fff;
    font-size: 26px;
    font-family: inherit;
    padding: 20px;
    text-align: left;
    cursor: pointer;
    transition: background 0.15s;
}

.card.selected {
    background: #111;
    color: #fff;
}

/* Классификация */
.classify-box {
    border: 2px solid #000;
    background: #fff;
    font-size: 30px;
    padding: 35px;
}

.classify-buttons {
    display: flex;
    gap: 30px;
}

/* Пропуски */
.blank-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
    font-size: 28px;
    border: 2px solid #000;
    background: #fff;
    padding: 25px;
}

.opt-btn {
    border: 2px solid #000;
    border-radius: 999px;
    background: transparent;
    font-size: 24px;
    font-family: inherit;
    padding: 8px 20px;
    cursor: pointer;
}

.opt-btn.chosen {
    background: #111;
    color: #fff;
}

/* Кнопки-таблетки */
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
    align-self: flex-start;
}

.pill-btn.light {
    background: #fff;
    color: #111;
    border: 2px solid #111;
}

.pill-btn:hover {
    opacity: 0.75;
}

.instruction { color: #000; }

.card { color: #000; background: #fff; }
.card.selected { color: #fff; background: #111; }

.classify-box { color: #000; }
.blank-row { color: #000; }
.blank-text { color: #000; }

.opt-btn { color: #000; background: #fff; }
.opt-btn.chosen { color: #fff; background: #111; }
</style>
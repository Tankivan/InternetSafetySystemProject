<template>
    <div class="stats-page">
        <div class="corner top-left"></div>
        <div class="corner top-right"></div>
        <div class="corner bottom-left"></div>
        <div class="corner bottom-right"></div>

        <header class="header">
          <div class="shield-icon">
            <img src="../assets/icons/shield.png" alt="Щит" class="shield-img">
          </div>
          
          <h1 class="page-title">Статистика</h1>

          <button class="btn-menu" @click="goToMenu">Меню</button>
        </header>
        
        <section class="summary-card">
            <div class="summary-top">
                Роль: {{ currentRole }} <span class="divider">|</span> Ранг: {{ currentRank }}
            </div>
            <div class="summary-bottom">
                <div class="stat-item">
                    <span>Всего очков: {{ historyStore.getTotalScore() }}</span>
                    <div class="underline"></div>
                </div>
                
                <div class="stat-item">
                    <span>Пройдено уровней: {{ historyStore.getCompletedLevels() }}/{{ maxLevels }}</span>
                    <div class="progress-bar">
                        <div class="progress-fill" :style="{width: Math.min(historyStore.getCompletedLevels() / maxLevels * 100, 100) + '%'}"></div>
                    </div>            
                </div>
                <div class="stat-item">
                    <span>Всего ошибок: {{ historyStore.getTotalErrors() }}</span>
                    <div class="underline"></div>
                </div>
            </div>
        </section>

        <div class="action-buttons">
            <button class="btn-dark" @click="filterMode('Мини-игры')">Статистика: Мини-игры</button>
            <button class="btn-dark" @click="filterMode('Испытание на время')">Статистика: Испытание на время</button>
        </div>

        <section class="history-card">
            <h2 class="history-title">История попыток</h2>
            <div class="history-list">
                <div v-for="attempt in displayedAttempts"
                :key="attempt.id"
                class="history-item">Попытка #{{ attempt.id }} | {{ attempt.date }} | {{ attempt.mode }}: {{ attempt.result }} | Очки: {{ attempt.score }}</div>
                <div v-if="displayedAttempts.length === 0" class="empty-message">Пока нет пройденных испытаний. Начни игру, чтобы увидеть статистику!</div>
            </div>
        </section>        
    </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useHistoryStore } from '../stores/historyStore'
import { useUserStore } from '../stores/userStore'
import { scenarios } from '../data/scenarios'

const maxLevels = computed(() => scenarios.length)

const router = useRouter()
const historyStore = useHistoryStore()
const userStore = useUserStore()

const selectedMode = ref<string | null>(null)

const roleNames: Record<string, string> = {
    schoolboy: 'Школьник',
    student: 'Студент',
    senior: 'Пожилой человек'
}

const currentRole = computed(() => {
    const role = userStore.role
    if (role) {
        return roleNames[role]
    }
    return 'Не выбран'
})

const currentRank = computed(() => {
    const score = historyStore.getTotalScore()
    if (score >= 10000) return 'Эксперт'
    if (score >= 4000) return 'Профессионал'
    if (score >= 1000) return 'Любитель'
    return 'Новичок'
})

//get загрузка истории попыток
//при открытии экрана статистики нужно запросить историю с сервера

const displayedAttempts = computed(() => {
    if (!selectedMode.value) {
        return historyStore.getRecentAttempts(10)
    }
    return historyStore.attempts.filter(a => a.mode === selectedMode.value)
})

function filterMode(mode: string) {
    if (selectedMode.value === mode) {
        selectedMode.value = null
    }
    else {
        selectedMode.value = mode
    }
}

function goToMenu() {
    router.push('/')
}
</script>

<style scoped>
.stats-page {
    min-height: 100vh;
    background: #fff;
    padding: 20px 40px;
    position: relative;
    font-family: Arial, sans-serif;
    color: #000;
    margin: 0;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    overflow: hidden;
}

.corner {
    position: absolute;
    width: 72px;
    height: 72px;
    pointer-events: none;
    background-size: contain;
    background-repeat: no-repeat;
    z-index: 10;
}

.top-left {
    top: 7px !important;
    left: 7px !important;
    bottom: auto !important;
    right: auto !important;;
    background-image: url(../assets/icons/top-left.png);
}

.top-right {
    top: 7px !important;
    right: 7px !important;
    bottom: auto !important;
    left: auto !important;
    background-image: url(../assets/icons/top-right.png);
}

.bottom-left {
    bottom: 7px !important;
    left: 7px !important;
    top: auto !important;
    right: auto !important;
    background-image: url(../assets/icons/bottom-left.png);
}

.bottom-right {
    bottom: 7px !important;
    right: 7px !important;
    top: auto !important;
    left: auto !important;
    background-image: url(../assets/icons/bottom-right.png);
}

.header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 30px;
}

.shield-icon {
    width: 100px;
    height: 100px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.shield-img {
    width: 100%;
    height: 100%;
    object-fit: contain;
}

.page-title {
    font-size: 48px;
    font-weight: 900;
    color: black;
    margin: 20px 0 0 0;
    text-align: center;
    flex-grow: 1;
    letter-spacing: 1px;
}

.btn-menu {
    background: #1a1a1a;
    color: #fff;
    border: none;
    border-radius: 30px;
    padding: 12px 40px;
    font-size: 20px;
    cursor: pointer;
    margin-top: 20px;
    font-family: Arial, sans-serif;
}

.summary-card {
    border: 2px solid #000;
    border-radius: 8px;
    margin: 0 auto 40px auto;
    width: 100%;
    max-width: 1000px;
}

.summary-top {
    border-bottom: 2px solid #000;
    padding: 15px;
    text-align: center;
    font-size: 22px;
}

.divider {
    margin: 0 10px;
    color: #666;
}

.summary-bottom {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    padding: 25px 40px;
}

.stat-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    font-size: 20px;
    width: 30%;
    text-align: center;
}

.underline {
    width: 120px;
    height: 2px;
    background: #999;
    margin-top: 5px;
}

.progress-bar {
    width: 120px;
    height: 6px;
    background: #e0e0e0;
    border-radius: 3px;
    margin-top: 5px;
}

.progress-fill {
    height: 100%;
    background: #000;
    border-radius: 3px;
    transition: width 0.3s;    
}

.action-buttons {
    display: flex;
    justify-content: center;
    gap: 40px;
    margin-bottom: 50px;
}

.btn-dark {
    background: #1a1a1a;
    color: #fff;
    border: none;
    border-radius: 30px;
    padding: 15px 40px;
    font-size: 20px;
    cursor: pointer;
    font-family: Arial, sans-serif;
}

.btn-dark:hover {
    background: #333;
}

.history-card {
    border: 2px solid #000;
    border-radius: 8px;
    margin: 0 auto 80px auto;
    width: 100%;
    max-width: 1000px;
    position: relative;
    box-sizing: border-box;    
}

.history-card::after {
    content: '';
    position: absolute;
    right: -2px;
    bottom: -2px;
    width: 30px;
    height: 20px;
    background: #fff;
    border-left: 2px solid #000;
    border-top: 2px solid #000;
    border-top-left-radius: 5px;
    box-sizing: border-box;
    z-index: -2;
}

.history-title {
    border-bottom: 2px solid #000;
    padding: 15px;
    color: black;
    text-align: center;
    font-size: 22px;
    font-weight: normal;
    margin: 0;
}

.history-list {
    padding: 0 30px;
}

.history-item {
    padding: 20px 0;
    border-bottom: 1px solid #ccc;
    font-size: 22px;
}

.history-item:last-child {
    border-bottom: none;
}

.empty-message {
    padding: 30px 0;
    text-align: center;
    color: #666;
    font-style: italic;
    font-size: 18px;
}

.btn-back {
    position: absolute;
    bottom: 40px;
    right: 50px;
    background: #1a1a1a;
    color: #fff;
    border: none;
    border-radius: 30px;
    padding: 15px 40px;
    font-size: 20px;
    cursor: pointer;
    font-family: Arial, sans-serif;
    z-index: 10;
}
</style>
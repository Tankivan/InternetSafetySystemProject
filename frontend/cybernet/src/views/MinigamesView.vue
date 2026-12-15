<template>
    <div class="minigames-page">
        <header class="page-header">
            <h1 class="title">Мини-игры</h1>
            <button class="pill-btn" @click="$router.push('/')">Меню</button>
        </header>

        <div class="games-list">
            <div v-for="(game, index) in minigames" :key="game.id" class="game-row">
                <span class="game-title">
                    {{ index + 1 }}. {{ game.title }} — {{ statusText(game.id) }}
                </span>
                <button class="pill-btn" @click="play(game.id)">
                    {{ store.getStatus(game.id) === 'done' ? 'Ещё раз' : 'Играть' }}
                </button>
            </div>
        </div>

        <button class="pill-btn bottom-right" @click="$router.back()">Назад</button>
    </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { minigames } from '../data/minigames'
import { useMinigamesStore } from '../stores/minigamesStore'
// TODO: backend — загрузить список мини-игр 
const router = useRouter()
const store = useMinigamesStore()

function statusText(id: number): string {
    // TODO: backend — загрузить прогресс и очки игрока 
    const status = store.getStatus(id)
    if (status === 'done') return `Пройдено (${store.getScore(id)} очков)`
    if (status === 'inprogress') return 'В процессе'
    return 'Не начато'
}

function play(id: number) {
    router.push(`/minigame/${id}`)
}
</script>

<style scoped>
.minigames-page {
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
    margin-bottom: 60px;
}

.title {
    font-size: 48px;
    font-weight: 700;
    margin: 0;
    color: #000;
}

.games-list {
    display: flex;
    flex-direction: column;
    gap: 30px;
    max-width: 1100px;
}

.game-row {
    border: 2px solid #000;
    background: #fff;
    padding: 25px 35px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 30px;
}

.game-title {
    font-size: 30px;
    color: #000;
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

.pill-btn:hover {
    opacity: 0.75;
}

.bottom-right {
    position: absolute;
    bottom: 40px;
    right: 60px;
}
</style>
import { createRouter, createWebHistory } from "vue-router"
import MainMenuView from "../views/MainMenuView.vue"
import RoleSelectView from "../views/RoleSelectView.vue"
import GameModeView from "../views/GameModeView.vue"
import GameSessionView from "../views/GameSessionView.vue"
import ResultView from "../views/ResultView.vue"
import StatisticsView from "../views/StatisticsView.vue"
import SettingsView from "../views/SettingsView.vue"
import MinigamesView from "../views/MinigamesView.vue"
import MinigameSessionView from "../views/MinigameSessionView.vue"
import TimeTrialView from "../views/TimeTrialView.vue"

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {path: '/', name: 'menu', component: MainMenuView},
        {path: '/role', name: 'role', component: RoleSelectView},
        {path: '/mode', name: 'mode', component: GameModeView},
        {path: '/game', name: 'game', component: GameSessionView},
        {path: '/result', name: 'result', component: ResultView},
        {path: '/statistics', name: 'statistics', component: StatisticsView},
        {path: '/settings', name: 'settings', component: SettingsView},
        { path: '/minigame', name: 'minigames', component: MinigamesView },
        { path: '/minigame/:id', name: 'minigame', component: MinigameSessionView },
        { path: '/time', name: 'timetrial', component: TimeTrialView },
    ]
})

export default router
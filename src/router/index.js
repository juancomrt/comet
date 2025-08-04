import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Missions from '../views/Missions.vue'
import Skills from '../views/Skills.vue'
import Inventory from '../views/Inventory.vue'
import Settings from '../views/Settings.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/missions', name: 'Missions', component: Missions },
  { path: '/skills', name: 'Skills', component: Skills },
  { path: '/inventory', name: 'Inventory', component: Inventory },
  { path: '/settings', name: 'Settings', component: Settings },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router

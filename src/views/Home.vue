<template>
  <div>
    <h1>Bienvenido a Comet</h1>

    <!-- Personaje clicable -->
    <div class="character-center" @click="goToInventory">
      <div class="sprite">
        <div class="layer base"></div>
        <div
          v-for="item in equippedItems"
          :key="item"
          :class="['layer', item]"
          :style="getMaskedStyle(item)"
        />
      </div>
    </div>

    <!-- Barra de experiencia -->
    <div class="xp-section">
      <p>XP Total: {{ totalXp }}</p>
      <div class="xp-bar-container">
        <div class="xp-bar" :style="{ width: xpPercentage + '%' }"></div>
      </div>
      <p>Nivel: {{ level }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCharacterStore } from '../stores/useCharacterStore'
import { onAuthStateChanged } from 'firebase/auth'
import { collection, query, where, onSnapshot } from 'firebase/firestore'
import { auth, db } from '../firebase'

const router = useRouter()
const store = useCharacterStore()
const equippedItems = ['shirt', 'jacket', 'jeans', 'shoes', 'cap']

const goToInventory = () => router.push('/inventario')

function getMaskedStyle(item) {
  const imgPath = `/src/assets/avatar/clothes/${item}.png`
  return {
    backgroundColor: store.colors[item] || '#ffffff',
    backgroundImage: `url(${imgPath})`,
    backgroundBlendMode: 'multiply',
    backgroundRepeat: 'no-repeat',
    backgroundSize: 'cover',
    backgroundPosition: '0px 0px',
    animation: 'walk 2.43s steps(17) infinite',
    maskImage: `url(${imgPath})`,
    WebkitMaskImage: `url(${imgPath})`,
    maskSize: 'cover',
    WebkitMaskSize: 'cover',
    imageRendering: 'pixelated',
    opacity: store.equipped[item] ? 1 : 0,
    width: '64px',
    height: '64px',
    position: 'absolute'
  }
}

// XP logic
const XP_PER_LEVEL = 100
const totalXp = ref(0)

const level = computed(() => Math.floor(totalXp.value / XP_PER_LEVEL) + 1)
const xpPercentage = computed(() => (totalXp.value % XP_PER_LEVEL) * 100 / XP_PER_LEVEL)

onMounted(() => {
  onAuthStateChanged(auth, (user) => {
    if (user) {
      const q = query(collection(db, 'missions'), where('uid', '==', user.uid))
      onSnapshot(q, (snapshot) => {
        let xp = 0
        snapshot.forEach(doc => {
          if (doc.data().completed) {
            xp += doc.data().rewardXp || 0
          }
        })
        totalXp.value = xp
      })
    }
  })
})
</script>

<style scoped>
.character-center {
  margin: 50px 0;
  display: flex;
  justify-content: center;
  width: 100%;
  cursor: pointer;
}

.sprite {
  width: 64px;
  height: 64px;
  position: relative;
  transform: scale(4);
  transform-origin: center;
  image-rendering: pixelated;
}

.layer {
  position: absolute;
  width: 64px;
  height: 64px;
  z-index: 2;
}

.base {
  background-image: url('../assets/avatar/idle.png');
  background-size: 1088px 64px;
  animation: walk 2.43s steps(17) infinite;
  z-index: 1;
}

.shirt { z-index: 2; }
.jacket { z-index: 3; }
.jeans { z-index: 2; }
.shoes { z-index: 2; }
.cap { z-index: 4; }

@keyframes walk {
  from { background-position: 0px 0px; }
  to { background-position: -1088px 0px; }
}

.xp-section {
  margin-top: 10px;
}
.xp-bar-container {
  width: 100%;
  height: 20px;
  background-color: #ddd;
  border-radius: 10px;
  overflow: hidden;
}
.xp-bar {
  height: 100%;
  background-color: #4CAF50;
}
</style>
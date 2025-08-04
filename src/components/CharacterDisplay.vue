<template>
  <div class="character">
    <div class="sprite-layer" v-for="layer in layers" :key="layer.name"
         :style="{ opacity: layer.condition ? 1 : 0 }">
      <div class="sprite" :style="{ backgroundImage: `url(${layer.src})`, animationDelay: delay }"></div>
    </div>
  </div>
</template>

<script setup>
import { useCharacterStore } from '../stores/useCharacterStore'
import { computed } from 'vue'

const store = useCharacterStore()
const equipped = computed(() => store.equipped)

// Alineado con tus capas sprite PNG
const layers = computed(() => [
  { name: 'base', src: '/sprites/base.png', condition: true },
  { name: 'shirt', src: '/sprites/playera.png', condition: equipped.value.shirt },
  { name: 'jeans', src: '/sprites/jeans.png', condition: equipped.value.jeans },
  { name: 'shoes', src: '/sprites/shoes.png', condition: equipped.value.shoes },
  { name: 'jacket', src: '/sprites/jacket.png', condition: equipped.value.jacket },
  { name: 'cap', src: '/sprites/cap.png', condition: equipped.value.cap },
])

// Para animación sincronizada
const delay = `-${(Date.now() % 1000) / 1000}s`
</script>

<style scoped>
.character {
  position: relative;
  width: 64px;
  height: 64px;
}

.sprite-layer {
  position: absolute;
  width: 64px;
  height: 64px;
}

.sprite {
  width: 64px;
  height: 64px;
  background-repeat: no-repeat;
  background-size: 1024px; /* 16 frames * 64px */
  animation: walk 1s steps(16) infinite;
  image-rendering: pixelated;
}

@keyframes walk {
  from { background-position: 0 0; }
  to { background-position: -1024px 0; }
}
</style>
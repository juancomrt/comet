<template>
  <canvas
    ref="canvasRef"
    class="layer"
    width="64"
    height="64"
  ></canvas>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useCharacterStore } from '../stores/useCharacterStore'

const props = defineProps({ item: String })
const store = useCharacterStore()
const canvasRef = ref(null)

let frame = 0
const frameCount = 17
let spriteImage = new Image()

function drawFrame() {
  const ctx = canvasRef.value.getContext('2d')
  if (!ctx || !spriteImage.complete) return

  ctx.clearRect(0, 0, 64, 64)
  ctx.globalAlpha = 0.8
  ctx.globalCompositeOperation = 'source-over'

  ctx.drawImage(
    spriteImage,
    frame * 64, 0, 64, 64,
    0, 0, 64, 64
  )

  // Color overlay
  ctx.globalCompositeOperation = 'source-in'
  ctx.fillStyle = store.colors[props.item] || '#ffffff'
  ctx.fillRect(0, 0, 64, 64)
}

function animate() {
  frame = (frame + 1) % frameCount
  drawFrame()
  requestAnimationFrame(animate)
}

onMounted(() => {
  spriteImage.src = `/src/assets/avatar/clothes/${props.item}.png`
  spriteImage.onload = () => {
    drawFrame()
    animate()
  }
})

watch(() => store.colors[props.item], drawFrame)
</script>

<style scoped>
.layer {
  position: absolute;
  image-rendering: pixelated;
  width: 64px;
  height: 64px;
}
</style>
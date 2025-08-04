<template>
  <div class="inventory">
    <div class="slots">
      <div
        v-for="item in equippedItems"
        :key="'eq-' + item"
        class="slot"
        @drop="onDrop(item)"
        @dragover.prevent
      >
        <div
          v-if="store.equipped[item]"
          class="item-preview"
          :style="previewStyle(item)"
          draggable="true"
          @dragstart="onDragStart(item)"
          @mousedown="startHold(item)"
          @mouseup="cancelHold"
          @mouseleave="cancelHold"
        />
      </div>
    </div>

    <div class="character-center">
      <div class="sprite">
        <div class="layer base"></div>
        <ClothingCanvas class="layer" />
      </div>
    </div>

    <div class="slots">
      <div
        v-for="item in equippedItems"
        :key="'inv-' + item"
        class="slot"
        @drop="onDrop(item)"
        @dragover.prevent
      >
        <div
          v-if="!store.equipped[item]"
          class="item-preview"
          :style="previewStyle(item)"
          draggable="true"
          @dragstart="onDragStart(item)"
          @mousedown="startHold(item)"
          @mouseup="cancelHold"
          @mouseleave="cancelHold"
        />
      </div>
    </div>

    <div v-if="pickerVisible" class="color-picker-modal">
      <input type="color" v-model="tempColor" @input="previewColor" />
      <button @click="confirmColor">Confirmar</button>
      <button @click="cancelColor">Cancelar</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useCharacterStore } from '../stores/useCharacterStore'
import ClothingCanvas from '../components/ClothingCanvas.vue'

const store = useCharacterStore()
const equippedItems = ['shirt', 'jacket', 'jeans', 'shoes', 'cap']

const pickerVisible = ref(false)
const heldItem = ref(null)
const tempColor = ref('#ffffff')
let holdTimer = null

function onDragStart(item) {
  event.dataTransfer.setData('item', item)
}
function onDrop(item) {
  const drag = event.dataTransfer.getData('item')
  if (drag === item) store.equipped[drag] ? store.unequip(drag) : store.equip(drag)
}
function startHold(item) {
  holdTimer = setTimeout(() => {
    heldItem.value = item
    tempColor.value = store.colors[item] || '#ffffff'
    pickerVisible.value = true
  }, 600)
}
function cancelHold() {
  clearTimeout(holdTimer)
}
function confirmColor() {
  store.setColor(heldItem.value, tempColor.value)
  pickerVisible.value = false
}
function cancelColor() {
  pickerVisible.value = false
}
function previewColor() {
  store.setColor(heldItem.value, tempColor.value)
}

function previewStyle(item) {
  const path = `/src/assets/avatar/clothes/${item}.png`
  return {
    backgroundImage: `url(${path})`,
    backgroundColor: store.colors[item] || '#ffffff',
    maskImage: `url(${path})`,
    WebkitMaskImage: `url(${path})`,
    backgroundBlendMode: 'multiply',
    maskSize: 'cover',
    backgroundRepeat: 'no-repeat',
    backgroundSize: 'cover',
    width: '64px',
    height: '64px',
    imageRendering: 'pixelated'
  }
}
</script>

<style scoped>
.inventory {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
  padding-top: 20px;
}
.slots {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: center;
}
.slot {
  width: 64px;
  height: 64px;
  background: #222;
  border: 2px dashed #555;
  display: flex;
  align-items: center;
  justify-content: center;
}
.item-preview {
  cursor: pointer;
}
.character-center {
  display: flex;
  justify-content: center;
  width: 100%;
  margin: 50px 0;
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
  width: 64px;
  height: 64px;
  position: absolute;
  animation: walk 2.43s steps(17) infinite;
  z-index: 2;
}
.base {
  background-image: url('../assets/avatar/idle.png');
  z-index: 1;
}
@keyframes walk {
  from {
    background-position: 0px;
  }
  to {
    background-position: -1088px;
  }
}
.color-picker-modal {
  position: fixed;
  top: 30%;
  left: 50%;
  transform: translateX(-50%);
  background: #fff;
  padding: 16px;
  border: 2px solid #333;
  z-index: 999;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.color-picker-modal input {
  width: 40px;
  height: 40px;
  border: none;
  padding: 0;
}
.color-picker-modal button {
  padding: 6px 12px;
  background: #4caf50;
  color: #fff;
  border: none;
  cursor: pointer;
  border-radius: 3px;
}
</style>
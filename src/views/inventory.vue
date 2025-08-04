<script setup>
import { ref } from 'vue'
import { useCharacterStore } from '../stores/useCharacterStore'

const store = useCharacterStore()
const equippedItems = ['shirt', 'jacket', 'jeans', 'shoes', 'cap']

const pickerVisible = ref(false)
const heldItem = ref(null)
const tempColor = ref('#ffffff')
let holdTimer = null

function onDragStart(event, item) {
  event.dataTransfer.setData('item', item)
}
function onDrop(event, item) {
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
  pickerVisible.value = false
}
function cancelColor() {
  pickerVisible.value = false
}
function previewColor() {
  store.setColor(heldItem.value, tempColor.value)
}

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
</script>

<template>
  <div class="inventory">
    <!-- Equipados -->
    <div class="slots">
      <div v-for="item in equippedItems" :key="'eq-'+item" class="slot" @drop="event => onDrop(event, item)" @dragover.prevent>
        <div
          v-if="store.equipped[item]"
          class="item-preview"
          :style="getMaskedStyle(item)"
          draggable="true"
          @dragstart="event => onDragStart(event, item)"
          @mousedown="startHold(item)"
          @mouseup="cancelHold"
          @mouseleave="cancelHold"
        />
      </div>
    </div>

    <!-- Personaje -->
    <div class="character-center">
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

    <!-- Inventario -->
    <div class="slots">
      <div v-for="item in equippedItems" :key="'inv-'+item" class="slot" @drop="event => onDrop(event, item)" @dragover.prevent>
        <div
          v-if="!store.equipped[item]"
          class="item-preview"
          :style="getMaskedStyle(item)"
          draggable="true"
          @dragstart="event => onDragStart(event, item)"
          @mousedown="startHold(item)"
          @mouseup="cancelHold"
          @mouseleave="cancelHold"
        />
      </div>
    </div>

    <!-- Selector de color -->
    <div v-if="pickerVisible" class="color-picker-modal">
      <input type="color" v-model="tempColor" @input="previewColor" />
      <button @click="confirmColor">Confirmar</button>
      <button @click="cancelColor">Cancelar</button>
    </div>
  </div>
</template>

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
  width: 64px;
  height: 64px;
  cursor: pointer;
  position: relative;
}

.character-center {
  margin: 50px 0;
  display: flex;
  justify-content: center;
  width: 100%;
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
  z-index: 1;
  animation: walk 2.43s steps(17) infinite;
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
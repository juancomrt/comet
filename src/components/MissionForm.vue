
<template>
  <div>
    <h2>Agregar Misión</h2>
    <input v-model="title" placeholder="Título" />
    <select v-model="difficulty">
      <option value="easy">Fácil</option>
      <option value="medium">Media</option>
      <option value="hard">Difícil</option>
    </select>
    <button @click="addMission">Guardar Misión</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { db } from '../firebase'
import { collection, addDoc } from 'firebase/firestore'
import { auth } from '../firebase'

const title = ref('')
const difficulty = ref('easy')

const addMission = async () => {
  if (!auth.currentUser) {
    alert("Debes iniciar sesión")
    return
  }

  const xpMap = {
    easy: 10,
    medium: 20,
    hard: 30
  }

  await addDoc(collection(db, "missions"), {
    title: title.value,
    difficulty: difficulty.value,
    rewardXp: xpMap[difficulty.value],
    uid: auth.currentUser.uid,
    createdAt: new Date(),
    completed: false
  })

  title.value = ''
  difficulty.value = 'easy'
  alert("Misión guardada")
}
</script>


<template>
  <div>
    <h2>Misiones</h2>
    <ul>
      <li v-for="mission in missions" :key="mission.id">
        <span :style="{ textDecoration: mission.completed ? 'line-through' : 'none' }">
          {{ mission.title }} ({{ mission.difficulty }}) - XP: {{ mission.rewardXp }}
        </span>
        <button v-if="!mission.completed" @click="completeMission(mission.id)">✅ Completar</button>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { db } from '../firebase'
import { collection, query, where, onSnapshot, doc, updateDoc } from 'firebase/firestore'
import { auth } from '../firebase'

const missions = ref([])

onMounted(() => {
  if (!auth.currentUser) return

  const q = query(collection(db, "missions"), where("uid", "==", auth.currentUser.uid))
  onSnapshot(q, (querySnapshot) => {
    missions.value = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  })
})

const completeMission = async (id) => {
  const missionRef = doc(db, "missions", id)
  await updateDoc(missionRef, {
    completed: true
  })
}
</script>

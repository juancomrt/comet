<template>
  <div>
    <h2>Ajustes</h2>

    <div v-if="user">
      <p>Sesión iniciada como: <strong>{{ user.email }}</strong></p>
      <button @click="logout">Cerrar sesión</button>
    </div>

    <div v-else>
      <p>No has iniciado sesión.</p>
      <router-link to="/login">Iniciar sesión</router-link> |
      <router-link to="/register">Registrarse</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { auth } from '../firebase'
import { onAuthStateChanged, signOut } from 'firebase/auth'

const user = ref(null)

onMounted(() => {
  onAuthStateChanged(auth, (u) => {
    user.value = u
  })
})

const logout = async () => {
  await signOut(auth)
  user.value = null
}
</script>
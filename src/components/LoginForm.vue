<template>
  <div>
    <h2>Iniciar sesión</h2>
    <input v-model="email" type="email" placeholder="Correo" />
    <input v-model="password" type="password" placeholder="Contraseña" />
    <button @click="login">Entrar</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase'

const email = ref('')
const password = ref('')

const login = async () => {
  try {
    await signInWithEmailAndPassword(auth, email.value, password.value)
    alert('Sesión iniciada con éxito')
  } catch (error) {
    alert('Error al iniciar sesión: ' + error.message)
  }
}
</script>
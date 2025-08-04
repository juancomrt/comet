<template>
  <div>
    <h2>Registrarse</h2>
    <input v-model="email" type="email" placeholder="Correo" />
    <input v-model="password" type="password" placeholder="Contraseña" />
    <button @click="register">Registrar</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase'

const email = ref('')
const password = ref('')

const register = async () => {
  try {
    await createUserWithEmailAndPassword(auth, email.value, password.value)
    alert('Usuario registrado con éxito')
  } catch (error) {
    alert('Error al registrar: ' + error.message)
  }
}
</script>
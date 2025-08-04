<template>
  <div>
    <nav>
      <router-link to="/">Inicio</router-link> |
      <router-link to="/missions">Misiones</router-link> |
      <router-link to="/skills">Habilidades</router-link> |
      <router-link to="/inventory">Inventario</router-link> |
      <router-link to="/settings">Ajustes</router-link>
    </nav>
    <router-view />
  </div>
</template>

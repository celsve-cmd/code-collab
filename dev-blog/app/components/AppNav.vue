<script setup lang="ts">
const route = useRoute()
</script>

<template>
  <nav>
    <NuxtLink to="/" :class="{ aktiv: route.path === '/' }">Hjem</NuxtLink>
    <NuxtLink to="/about" :class="{ aktiv: route.path === '/about' }">Om</NuxtLink>
  </nav>
</template>

<style scoped>
nav {
  display: flex;
  gap: 1rem;
  padding: 1rem;
}
.aktiv { font-weight: bold; }
</style>
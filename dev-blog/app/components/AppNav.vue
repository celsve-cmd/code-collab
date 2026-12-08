<script setup lang="ts">
const route = useRoute()
</script>

<template>
  <nav>
    <NuxtLink to="/" :class="{ aktiv: route.path === '/' }">Hjem</NuxtLink>
    <NuxtLink to="/blog" :class="{ aktiv: route.path.startsWith('/blog') }">Blogg</NuxtLink>
    <NuxtLink to="/health" :class="{ aktiv: route.path === '/health' }">Health</NuxtLink>
    <NuxtLink to="/kontakt" :class="{ aktiv: route.path === '/kontakt' }">Kontakt</NuxtLink>
    <NuxtLink to="/about" :class="{ aktiv: route.path === '/about' }">Om</NuxtLink>
  </nav>
</template>

<style scoped>
nav {
  display: flex;
  gap: 1rem;
  padding: 1rem;
}

.aktiv {
  font-weight: bold;
}
</style>
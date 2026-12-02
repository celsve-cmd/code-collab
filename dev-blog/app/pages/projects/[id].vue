<script setup lang="ts">
const route = useRoute()
</script>

<template>
  <div>
    <h1>Prosjekt {{ route.params.id }}</h1>
    <NuxtLink to="/projects">Alle prosjekter</NuxtLink>
  </div>
</template>
<script setup lang="ts">
const route = useRoute()
</script>

<template>
  <p>Bruker {{ route.params.id }}</p>
</template>
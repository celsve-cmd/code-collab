<script setup lang="ts">
const { data } = await useFetch<{ ok: boolean; tid: string }>('/api/health')
</script>

<template>
    <p v-if="data">Serveren sier: {{ data.tid }}</p>
</template>
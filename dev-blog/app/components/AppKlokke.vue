<script setup lang="ts">
const klokke = ref(new Date().toLocaleTimeString('nb-NO'))
let timer: ReturnType<typeof setInterval>

onMounted(() => {
    timer = setInterval(() => {
        klokke.value = new Date().toLocaleTimeString('nb-NO')
    }, 1000)
})

onUnmounted(() => clearInterval(timer))
</script>

<template>
    <span>{{ klokke }}</span>
</template>
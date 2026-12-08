<script setup lang="ts">
const navn = ref('')
</script>

<template>
    <main>
        <h1>Kontakt</h1>
        <input v-model="navn" placeholder="Navn" />
        <button>Send</button>
    </main>
</template>
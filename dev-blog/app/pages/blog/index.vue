<script setup lang="ts">
const { data: posts } = await useAsyncData('blog-list', () =>
    queryCollection('blog').order('date', 'DESC').all(),
)
const klokke = ref('')

onMounted(() => {
    klokke.value = new Date().toLocaleTimeString('nb-NO')
})

useSeoMeta({
  title: 'Blogg — Dev Blog',
  description: 'Innlegg om Vue, Pinia, testing og Nuxt.',
  ogTitle: 'Blogg — Dev Blog',
  ogDescription: 'Innlegg om Vue, Pinia, testing og Nuxt.',
  ogType: 'website',
})
</script>

<template>
    <main>
        <h1>Blogg</h1>
        <ClientOnly fallback="Laster klokka …">
            <p>Klokka er
                <AppKlokke />
            </p>
        </ClientOnly>
        <ul>
            <li v-for="post in posts" :key="post.path">
                <NuxtLink :to="post.path">{{ post.title }}</NuxtLink>
                <p>{{ post.description }}</p>
            </li>
        </ul>
    </main>
</template>
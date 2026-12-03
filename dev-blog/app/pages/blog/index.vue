<script setup lang="ts">
const { data: posts } = await useAsyncData('blog-list', () =>
    queryCollection('blog').order('date', 'DESC').all(),
)
</script>

<template>
    <main>
        <h1>Blogg</h1>
        <ul>
            <li v-for="post in posts" :key="post.path">
                <NuxtLink :to="post.path">{{ post.title }}</NuxtLink>
                <p>{{ post.description }}</p>
            </li>
        </ul>
    </main>
</template>
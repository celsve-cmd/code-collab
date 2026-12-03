<script setup lang="ts">
const route = useRoute()
const slug = computed(() => route.params.slug as string)
const key = computed(() => `blog-${slug.value}`)

const { data: post } = await useAsyncData(key, async () => {
    const result = await queryCollection('blog')
        .path(`/blog/${slug.value}`)
        .first()

    if (!result) {
        throw createError({ statusCode: 404, statusMessage: 'Blogginnlegget finnes ikke' })
    }

    return result
})
</script>

<template>
    <article v-if="post">
        <h1>{{ post.title }}</h1>
        <p>{{ post.description }}</p>
        <time>{{ post.date }}</time>
        <ContentRenderer :value="post" />
    </article>
</template>
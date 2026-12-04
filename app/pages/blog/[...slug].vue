<script setup lang="ts">
const route = useRoute()
const { data: post } = await useAsyncData(`post-${route.path}`, () =>
  queryCollection('blog').path(route.path).first(),
)
if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Post not found', fatal: true })
}
useSeoMeta({ title: post.value.title, description: post.value.description })
</script>

<template>
  <article v-if="post" class="wrap py-12">
    <h1 class="sec-title">{{ post.title }}</h1>
    <p class="sec-sub">{{ post.date }}</p>
    <ContentRenderer :value="post" class="mt-10" />
  </article>
</template>

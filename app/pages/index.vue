<script setup lang="ts">
const { data: posts } = await useAsyncData('posts', () =>
  queryCollection('blog').where('draft', '=', false).order('date', 'DESC').all(),
)
useSeoMeta({ title: 'Jok3r Blog', description: 'Posts from under the big top.' })
</script>

<template>
  <section class="wrap py-12">
    <h1 class="sec-title">Latest posts</h1>
    <ul class="mt-10 grid gap-8">
      <li v-for="post in posts" :key="post.path" class="stock rounded-[var(--radius-card)] p-6">
        <NuxtLink :to="post.path" class="block">
          <h2 class="font-display text-3xl">{{ post.title }}</h2>
          <p class="mt-1 text-sm opacity-70">{{ post.date }}</p>
          <p class="mt-3">{{ post.description }}</p>
        </NuxtLink>
      </li>
    </ul>
  </section>
</template>

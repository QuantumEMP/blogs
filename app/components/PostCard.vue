<script setup lang="ts">
defineProps<{
  post: { path: string, title: string, description?: string, date: string, tags?: string[], cover?: string }
}>()
</script>

<template>
  <article class="stock post-card">
    <NuxtLink :to="post.path" class="post-card-link">
      <img v-if="post.cover" :src="post.cover" alt="" class="post-card-cover" loading="lazy">
      <div class="p-6">
        <time :datetime="post.date" class="text-sm font-bold uppercase tracking-wide">{{ formatDate(post.date) }}</time>
        <h2 class="mt-2 font-display text-3xl leading-tight">{{ post.title }}</h2>
        <p v-if="post.description" class="mt-3">{{ post.description }}</p>
      </div>
    </NuxtLink>
    <div v-if="post.tags?.length" class="flex flex-wrap gap-2 px-6 pb-6">
      <TagChip v-for="t in post.tags" :key="t" :tag="t" />
    </div>
  </article>
</template>

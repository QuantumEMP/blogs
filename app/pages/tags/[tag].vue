<script setup lang="ts">
const route = useRoute()
const slug = String(route.params.tag)
const { data: all } = await useAsyncData(`tag-${slug}`, () =>
  queryCollection('blog')
    .where('draft', '=', false)
    .select('path', 'title', 'description', 'date', 'tags', 'cover')
    .order('date', 'DESC')
    .all(),
)
const posts = computed(() => (all.value ?? []).filter(p => p.tags?.some(t => tagSlug(t) === slug)))
const label = computed(() => posts.value[0]?.tags?.find(t => tagSlug(t) === slug) ?? slug)
if (!posts.value.length) {
  throw createError({ statusCode: 404, statusMessage: 'Tag not found', fatal: true })
}
useSeoMeta({ title: () => `#${label.value} · Jok3r Blog`, description: () => `Posts tagged ${label.value}.` })
</script>

<template>
  <div>
    <section class="blk blk-primary !border-t-0">
      <div class="wrap">
        <NuxtLink to="/tags" class="font-bold underline underline-offset-4">&larr; All tags</NuxtLink>
        <h1 class="sec-title mt-4">#{{ label }}</h1>
        <p class="sec-sub">{{ posts.length }} {{ posts.length === 1 ? 'post' : 'posts' }}</p>
      </div>
    </section>
    <section class="blk blk-base">
      <div class="wrap grid gap-10 md:grid-cols-2">
        <PostCard v-for="post in posts" :key="post.path" :post="post" />
      </div>
    </section>
  </div>
</template>

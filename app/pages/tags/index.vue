<script setup lang="ts">
const { data: posts } = await useAsyncData('tag-index', () =>
  queryCollection('blog').where('draft', '=', false).select('tags').all(),
)
const tags = computed(() => {
  const counts = new Map<string, number>()
  for (const p of posts.value ?? []) for (const t of p.tags ?? []) counts.set(t, (counts.get(t) ?? 0) + 1)
  return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
})
useSeoMeta({ title: 'Tags · Jok3r Blog', description: 'Browse posts by tag.' })
</script>

<template>
  <div>
    <section class="blk blk-primary !border-t-0">
      <div class="wrap">
        <h1 class="sec-title">Tags</h1>
        <p class="sec-sub">Every topic in the tent.</p>
      </div>
    </section>
    <section class="blk blk-base">
      <div class="wrap flex flex-wrap gap-4">
        <TagChip v-for="[tag, count] in tags" :key="tag" :tag="tag" :count="count" class="chip-lg" />
        <p v-if="!tags.length" class="sec-sub">No tags yet.</p>
      </div>
    </section>
  </div>
</template>

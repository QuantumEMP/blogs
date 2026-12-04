<script setup lang="ts">
const route = useRoute()
const { data: post } = await useAsyncData(`post-${route.path}`, () =>
  queryCollection('blog').path(route.path).first(),
)
if (!post.value || post.value.draft) {
  throw createError({ statusCode: 404, statusMessage: 'Post not found', fatal: true })
}

const { data: surround } = await useAsyncData(`surround-${route.path}`, () =>
  queryCollectionItemSurroundings('blog', route.path, { fields: ['title', 'description'] })
    .where('draft', '=', false)
    .order('date', 'DESC'),
)
const newer = computed(() => surround.value?.[0])
const older = computed(() => surround.value?.[1])

usePageSeo({
  title: post.value.title,
  description: post.value.description,
  image: post.value.cover,
  type: 'article',
  publishedTime: new Date(post.value.date).toISOString(),
  tags: post.value.tags,
})
</script>

<template>
  <article v-if="post">
    <header class="blk blk-primary !border-t-0">
      <div class="wrap">
        <time :datetime="post.date" class="font-bold uppercase tracking-wide">{{ formatDate(post.date) }}</time>
        <h1 class="sec-title mt-3 max-w-4xl">{{ post.title }}</h1>
        <p v-if="post.description" class="sec-sub max-w-3xl">{{ post.description }}</p>
        <div v-if="post.tags?.length" class="mt-6 flex flex-wrap gap-2">
          <TagChip v-for="t in post.tags" :key="t" :tag="t" />
        </div>
      </div>
    </header>

    <div class="blk blk-base">
      <div class="wrap">
        <img v-if="post.cover" :src="post.cover" alt="" class="stock post-cover">
        <ContentRenderer :value="post" class="prose" />
      </div>
    </div>

    <nav v-if="newer || older" aria-label="More posts" class="blk blk-paper">
      <div class="wrap grid gap-8 md:grid-cols-2">
        <NuxtLink v-if="older" :to="older.path" class="stock surround-card">
          <span class="text-sm font-bold uppercase tracking-wide">&larr; Older</span>
          <span class="mt-2 block font-display text-2xl leading-tight">{{ older.title }}</span>
        </NuxtLink>
        <span v-else />
        <NuxtLink v-if="newer" :to="newer.path" class="stock surround-card md:text-right">
          <span class="text-sm font-bold uppercase tracking-wide">Newer &rarr;</span>
          <span class="mt-2 block font-display text-2xl leading-tight">{{ newer.title }}</span>
        </NuxtLink>
      </div>
    </nav>
  </article>
</template>

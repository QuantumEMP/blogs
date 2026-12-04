<script setup lang="ts">
const { data: posts } = await useAsyncData('posts', () =>
  queryCollection('blog')
    .where('draft', '=', false)
    .select('path', 'title', 'description', 'date', 'tags', 'cover')
    .order('date', 'DESC')
    .all(),
)
useSeoMeta({ title: 'Jok3r Blog', description: 'Notes, builds and write-ups from under the big top.' })
</script>

<template>
  <div>
    <section class="blk blk-primary !border-t-0">
      <div class="wrap">
        <span class="sticker">Read all about it!</span>
        <h1 class="sec-title mt-6">The Jok3r Blog</h1>
        <p class="sec-sub max-w-2xl">Notes, builds and write-ups from under the big top.</p>
      </div>
    </section>

    <section class="blk blk-base">
      <div class="wrap">
        <h2 class="sr-only">All posts</h2>
        <div v-if="posts?.length" class="grid gap-10 md:grid-cols-2">
          <PostCard v-for="post in posts" :key="post.path" :post="post" />
        </div>
        <p v-else class="sec-sub">No posts yet. Check back soon.</p>
      </div>
    </section>
  </div>
</template>

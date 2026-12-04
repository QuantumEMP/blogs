<script setup lang="ts">
defineProps<{ tag: string, count?: number }>()
</script>

<template>
  <NuxtLink :to="`/tags/${tagSlug(tag)}`" class="chip">
    #{{ tag }}<span v-if="count !== undefined" class="chip-count">{{ count }}</span>
  </NuxtLink>
</template>

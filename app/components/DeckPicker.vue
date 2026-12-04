<script setup lang="ts">
const decks = [
  { id: 'heart', suit: '♥', label: 'Heart (dark red)' },
  { id: 'spade', suit: '♠', label: 'Spade (dark blue)' },
  { id: 'club', suit: '♣', label: 'Club (light blue)' },
  { id: 'diamond', suit: '♦', label: 'Diamond (light red)' },
] as const

const current = ref<string>('heart')

onMounted(() => {
  const cls = [...document.documentElement.classList].find(c => c.startsWith('pal-'))
  current.value = cls ? cls.slice(4) : 'heart'
})

function pick(id: string) {
  const html = document.documentElement
  for (const d of decks) html.classList.remove(`pal-${d.id}`)
  if (id !== 'heart') html.classList.add(`pal-${id}`)
  current.value = id
  try { localStorage.setItem('deck', id) } catch {}
}
</script>

<template>
  <div role="group" aria-label="Colour deck" class="deck-picker">
    <button
      v-for="d in decks"
      :key="d.id"
      type="button"
      class="deck-btn"
      :class="d.id === 'heart' || d.id === 'diamond' ? 'suit-red' : 'suit-black'"
      :aria-pressed="current === d.id"
      :aria-label="d.label"
      :title="d.label"
      @click="pick(d.id)"
    >
      {{ d.suit }}
    </button>
  </div>
</template>

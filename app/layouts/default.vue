<template>
  <div class="min-h-dvh flex flex-col">
    <header class="wrap py-6">
      <NuxtLink to="/" class="font-poster text-2xl">Jok3r Blog</NuxtLink>
    </header>
    <main class="flex-1">
      <slot />
    </main>
    <footer class="wrap py-10 text-sm opacity-80">
      &copy; {{ new Date().getFullYear() }} Jude &middot; <a href="https://jok3r.win" class="underline">jok3r.win</a>
    </footer>
  </div>
</template>

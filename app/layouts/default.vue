<template>
  <div class="min-h-dvh flex flex-col">
    <a href="#main" class="skip-link">Skip to content</a>
    <header class="topbar">
      <div class="wrap flex flex-wrap items-center justify-between gap-4 py-5">
        <NuxtLink to="/" class="font-poster text-2xl sm:text-3xl">Jok3r Blog</NuxtLink>
        <div class="flex flex-wrap items-center gap-x-6 gap-y-3">
          <nav aria-label="Main" class="flex gap-6 font-bold">
            <NuxtLink to="/" class="nav-link">Posts</NuxtLink>
            <NuxtLink to="/tags" class="nav-link">Tags</NuxtLink>
            <a href="https://jok3r.win" class="nav-link">Portfolio</a>
          </nav>
          <DeckPicker />
        </div>
      </div>
    </header>
    <main id="main" class="flex-1">
      <slot />
    </main>
    <footer class="blk blk-gold !py-10">
      <div class="wrap flex flex-wrap items-center justify-between gap-4 text-sm font-bold">
        <span>&copy; {{ new Date().getFullYear() }} Jude</span>
        <span class="flex gap-6">
          <a href="/feed.xml" class="underline underline-offset-4">RSS</a>
          <a href="https://jok3r.win" class="underline underline-offset-4">jok3r.win</a>
        </span>
      </div>
    </footer>
  </div>
</template>

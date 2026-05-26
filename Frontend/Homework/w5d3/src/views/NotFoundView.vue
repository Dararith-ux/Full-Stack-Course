<template>
  <div class="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">
    <div class="w-full max-w-xl rounded-[2rem] border border-slate-800 bg-slate-900 p-10 text-center shadow-2xl">
      <p class="text-sm uppercase tracking-[0.3em] text-cyan-300">404</p>
      <h1 class="mt-4 text-4xl font-semibold">Page not found</h1>
      <p class="mt-5 text-base leading-7 text-slate-400">
        The route you requested does not exist in this homework project.
      </p>
      <RouterLink
        to="/dashboard"
        class="mt-8 inline-flex rounded-2xl bg-cyan-400 px-6 py-3 font-medium text-slate-950 transition hover:bg-cyan-300"
      >
        Return to Dashboard
      </RouterLink>
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>

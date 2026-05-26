<template>
  <div class="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">
    <div class="w-full max-w-xl rounded-[2rem] border border-slate-800 bg-slate-900 p-10 text-center shadow-2xl">
      <p class="text-sm uppercase tracking-[0.3em] text-amber-300">Access Restricted</p>
      <h1 class="mt-4 text-4xl font-semibold">You do not have permission to view this page.</h1>
      <p class="mt-5 text-base leading-7 text-slate-400">
        The route exists, but your current role does not have access to it. Sign in with another role or go back to the dashboard.
      </p>
      <div class="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
        <RouterLink
          to="/dashboard"
          class="rounded-2xl bg-cyan-400 px-6 py-3 font-medium text-slate-950 transition hover:bg-cyan-300"
        >
          Back to Dashboard
        </RouterLink>
        <RouterLink
          to="/login"
          class="rounded-2xl border border-slate-700 px-6 py-3 font-medium text-white transition hover:border-cyan-300 hover:text-cyan-300"
        >
          Go to Login
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>

<script setup>
const teachingTasks = [
  'Review lesson structure for Vue 3 Component Mastery',
  'Publish updated assignment rubric for API Foundations',
  'Reply to student questions from the last cohort',
]
</script>

<template>
  <section class="space-y-8">
    <div>
      <p class="text-sm uppercase tracking-[0.3em] text-cyan-300">Teach</p>
      <h2 class="mt-3 text-4xl font-semibold text-white">Instructor workspace</h2>
      <p class="mt-4 max-w-3xl text-base leading-7 text-slate-400">
        This route is available to instructor and admin roles and represents course management features.
      </p>
    </div>

    <div class="grid gap-5 xl:grid-cols-[0.8fr_1.2fr]">
      <article class="rounded-[1.75rem] border border-slate-800 bg-cyan-400 p-6 text-slate-950">
        <p class="text-sm uppercase tracking-[0.3em]">Course Publishing</p>
        <h3 class="mt-3 text-3xl font-semibold">3 drafts awaiting review</h3>
        <p class="mt-4 text-sm leading-6">
          Use this area to simulate instructor-only content operations required by the homework.
        </p>
      </article>

      <article class="rounded-[1.75rem] border border-slate-800 bg-slate-900 p-6">
        <h3 class="text-xl font-semibold text-white">Teaching Checklist</h3>
        <ul class="mt-5 space-y-4 text-sm leading-6 text-slate-300">
          <li v-for="task in teachingTasks" :key="task">{{ task }}</li>
        </ul>
      </article>
    </div>
  </section>
</template>

<script setup>
const metrics = [
  { label: 'Active Students', value: '45' },
  { label: 'Monthly Enrollments', value: '120' },
  { label: 'Course Completion', value: '89%' },
  { label: 'Average Rating', value: '4.5' },
]
</script>

<template>
  <section class="space-y-8">
    <div>
      <p class="text-sm uppercase tracking-[0.3em] text-cyan-300">Analytics</p>
      <h2 class="mt-3 text-4xl font-semibold text-white">Performance overview</h2>
      <p class="mt-4 max-w-3xl text-base leading-7 text-slate-400">
        A role-restricted analytics view modeled after the assignment mockup.
      </p>
    </div>

    <div class="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      <article
        v-for="metric in metrics"
        :key="metric.label"
        class="rounded-[1.75rem] border border-slate-800 bg-slate-900 p-6"
      >
        <p class="text-sm text-slate-400">{{ metric.label }}</p>
        <p class="mt-4 text-4xl font-semibold text-white">{{ metric.value }}</p>
      </article>
    </div>

    <article class="rounded-[1.75rem] border border-slate-800 bg-slate-900 p-6">
      <h3 class="text-xl font-semibold text-white">Recent Activity</h3>
      <ul class="mt-5 space-y-4 text-sm leading-6 text-slate-300">
        <li>Student enrolled in Vue 3 Component Mastery.</li>
        <li>Quiz submission volume increased 18% this week.</li>
        <li>New comment posted in Design Systems for Developers.</li>
      </ul>
    </article>
  </section>
</template>

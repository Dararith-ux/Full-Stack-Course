<script setup>
import { computed } from 'vue'
import { getStoredUser, getEnrollments } from '../../lib/auth'

const user = computed(() => getStoredUser())
const enrollments = computed(() => getEnrollments())

const metricsByRole = {
  student: [
    { label: 'Active Courses', value: '3', note: 'Courses currently in progress' },
    { label: 'Completed Lessons', value: '17', note: 'Lessons finished this week' },
    { label: 'Average Score', value: '91%', note: 'Across quizzes and projects' },
  ],
  instructor: [
    { label: 'Students', value: '45', note: 'Students across active cohorts' },
    { label: 'Enrollments', value: '120', note: 'Total enrollments this month' },
    { label: 'Completion', value: '89%', note: 'Average completion rate' },
  ],
  admin: [
    { label: 'Users', value: '486', note: 'Registered users in the platform' },
    { label: 'Courses', value: '26', note: 'Published and draft courses' },
    { label: 'Retention', value: '94%', note: 'Thirty-day retention rate' },
  ],
}

const metrics = computed(() => metricsByRole[user.value?.role ?? 'student'])
</script>

<template>
  <section class="space-y-8">
    <div class="rounded-[2rem] border border-slate-800 bg-slate-900/70 p-8">
      <p class="text-sm uppercase tracking-[0.3em] text-cyan-300">Overview</p>
      <h2 class="mt-4 text-4xl font-semibold text-white">
        Welcome, {{ user?.name }}.
      </h2>
      <p class="mt-4 max-w-3xl text-base leading-7 text-slate-400">
        This dashboard uses nested routes, meta-driven titles, and role-based access. Your current role is
        <span class="capitalize text-cyan-300">{{ user?.role }}</span>.
      </p>
    </div>

    <div class="grid gap-5 lg:grid-cols-3">
      <article
        v-for="metric in metrics"
        :key="metric.label"
        class="rounded-[1.75rem] border border-slate-800 bg-slate-900 p-6"
      >
        <p class="text-sm text-slate-400">{{ metric.label }}</p>
        <p class="mt-4 text-4xl font-semibold text-white">{{ metric.value }}</p>
        <p class="mt-4 text-sm leading-6 text-slate-400">{{ metric.note }}</p>
      </article>
    </div>

    <div class="grid gap-5 xl:grid-cols-[1.3fr_0.7fr]">
      <article class="rounded-[1.75rem] border border-slate-800 bg-slate-900 p-6">
        <h3 class="text-xl font-semibold text-white">Recent Activity</h3>
        <ul class="mt-5 space-y-4 text-sm text-slate-300">
          <li>New assignment feedback was published for Vue 3 Component Mastery.</li>
          <li v-if="user?.role === 'student'">You are enrolled in {{ enrollments.length }} course(s).</li>
          <li v-else-if="user?.role === 'instructor'">Two students submitted project revisions in the last 24 hours.</li>
          <li v-else>One instructor requested access to analytics exports.</li>
          <li>Navigation guards are active for protected and restricted routes.</li>
        </ul>
      </article>

      <article class="rounded-[1.75rem] border border-slate-800 bg-cyan-400 p-6 text-slate-950">
        <h3 class="text-xl font-semibold">Homework Checklist</h3>
        <ul class="mt-4 space-y-3 text-sm leading-6">
          <li>Protected dashboard routes</li>
          <li>Role-based sidebar items</li>
          <li>Course detail dynamic route</li>
          <li>Unsaved profile form guard</li>
        </ul>
      </article>
    </div>
  </section>
</template>

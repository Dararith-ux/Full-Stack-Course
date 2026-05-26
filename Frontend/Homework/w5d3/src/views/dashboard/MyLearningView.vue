<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { courses } from '../../data/courses'
import { getEnrollments } from '../../lib/auth'

const enrollmentIds = computed(() => getEnrollments())

const enrolledCourses = computed(() => {
  return courses.filter((course) => enrollmentIds.value.includes(course.id))
})
</script>

<template>
  <section class="space-y-8">
    <div>
      <p class="text-sm uppercase tracking-[0.3em] text-cyan-300">My Learning</p>
      <h2 class="mt-3 text-4xl font-semibold text-white">Your enrolled courses</h2>
      <p class="mt-4 max-w-3xl text-base leading-7 text-slate-400">
        This page is restricted to the student role through route meta and the global navigation guard.
      </p>
    </div>

    <div v-if="enrolledCourses.length" class="grid gap-5 xl:grid-cols-2">
      <article
        v-for="course in enrolledCourses"
        :key="course.id"
        class="rounded-[1.75rem] border border-slate-800 bg-slate-900 p-6"
      >
        <p class="text-sm text-cyan-300">{{ course.category }}</p>
        <h3 class="mt-3 text-2xl font-semibold text-white">{{ course.title }}</h3>
        <p class="mt-4 text-sm leading-6 text-slate-400">{{ course.summary }}</p>
        <div class="mt-6 h-3 rounded-full bg-slate-800">
          <div class="h-3 rounded-full bg-cyan-400" :style="{ width: '68%' }" />
        </div>
        <p class="mt-3 text-sm text-slate-400">Progress: 68%</p>
        <RouterLink
          :to="{ name: 'course-detail', params: { id: course.id } }"
          class="mt-6 inline-flex rounded-2xl bg-cyan-400 px-5 py-3 text-sm font-medium text-slate-950 transition hover:bg-cyan-300"
        >
          Continue Learning
        </RouterLink>
      </article>
    </div>

    <div v-else class="rounded-[1.75rem] border border-dashed border-slate-700 bg-slate-900/70 p-8">
      <h3 class="text-2xl font-semibold text-white">No enrollments yet</h3>
      <p class="mt-4 max-w-2xl text-sm leading-6 text-slate-400">
        Open the Courses page and enroll in a course to populate this section.
      </p>
      <RouterLink
        :to="{ name: 'courses' }"
        class="mt-6 inline-flex rounded-2xl border border-slate-700 px-5 py-3 text-sm font-medium text-white transition hover:border-cyan-300 hover:text-cyan-300"
      >
        Browse Courses
      </RouterLink>
    </div>
  </section>
</template>

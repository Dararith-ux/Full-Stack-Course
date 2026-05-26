<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { courses } from '../../data/courses'
import { getStoredUser, getEnrollments } from '../../lib/auth'

const user = computed(() => getStoredUser())
const enrollments = computed(() => getEnrollments())

function isEnrolled(courseId) {
  return enrollments.value.includes(courseId)
}
</script>

<template>
  <section class="space-y-8">
    <div>
      <p class="text-sm uppercase tracking-[0.3em] text-cyan-300">Courses</p>
      <h2 class="mt-3 text-4xl font-semibold text-white">Browse available courses</h2>
      <p class="mt-4 max-w-3xl text-base leading-7 text-slate-400">
        Students can enroll from course details. Instructors and admins can review course information and jump into editing.
      </p>
    </div>

    <div class="grid gap-5 xl:grid-cols-2">
      <article
        v-for="course in courses"
        :key="course.id"
        class="rounded-[1.75rem] border border-slate-800 bg-slate-900 p-6"
      >
        <div class="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p class="text-sm text-cyan-300">{{ course.category }}</p>
            <h3 class="mt-2 text-2xl font-semibold text-white">{{ course.title }}</h3>
          </div>
          <span class="rounded-full bg-slate-800 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">
            {{ course.status }}
          </span>
        </div>

        <p class="mt-4 text-sm leading-6 text-slate-400">{{ course.summary }}</p>

        <div class="mt-5 grid gap-3 sm:grid-cols-2">
          <div class="rounded-2xl bg-slate-950/80 p-4 text-sm text-slate-300">Instructor: {{ course.instructor }}</div>
          <div class="rounded-2xl bg-slate-950/80 p-4 text-sm text-slate-300">Lessons: {{ course.lessons }}</div>
          <div class="rounded-2xl bg-slate-950/80 p-4 text-sm text-slate-300">Duration: {{ course.duration }}</div>
          <div class="rounded-2xl bg-slate-950/80 p-4 text-sm text-slate-300">Rating: {{ course.rating }}/5</div>
        </div>

        <div class="mt-6 flex flex-wrap items-center gap-3">
          <RouterLink
            :to="{ name: 'course-detail', params: { id: course.id } }"
            class="rounded-2xl bg-cyan-400 px-5 py-3 text-sm font-medium text-slate-950 transition hover:bg-cyan-300"
          >
            View details
          </RouterLink>
          <span
            v-if="user?.role === 'student' && isEnrolled(course.id)"
            class="rounded-2xl bg-emerald-500/15 px-4 py-3 text-sm font-medium text-emerald-300"
          >
            Enrolled
          </span>
          <span
            v-if="user?.role !== 'student'"
            class="rounded-2xl border border-slate-700 px-4 py-3 text-sm text-slate-300"
          >
            Editing available in detail view
          </span>
        </div>
      </article>
    </div>
  </section>
</template>

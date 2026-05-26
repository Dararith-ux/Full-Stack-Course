<template>
  <section v-if="course" class="space-y-8">
    <div class="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-8">
      <div class="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p class="text-sm uppercase tracking-[0.3em] text-cyan-300">{{ course.category }}</p>
          <h2 class="mt-3 text-4xl font-semibold text-white">{{ course.title }}</h2>
          <p class="mt-4 max-w-3xl text-base leading-7 text-slate-400">{{ course.summary }}</p>
        </div>
        <span class="rounded-full bg-slate-800 px-4 py-2 text-xs uppercase tracking-[0.2em] text-slate-300">
          {{ course.level }}
        </span>
      </div>
    </div>

    <div class="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
      <article class="rounded-[1.75rem] border border-slate-800 bg-slate-900 p-6">
        <h3 class="text-xl font-semibold text-white">Course Snapshot</h3>
        <div class="mt-5 grid gap-3 sm:grid-cols-2">
          <div class="rounded-2xl bg-slate-950/80 p-4 text-sm text-slate-300">Instructor: {{ course.instructor }}</div>
          <div class="rounded-2xl bg-slate-950/80 p-4 text-sm text-slate-300">Lessons: {{ course.lessons }}</div>
          <div class="rounded-2xl bg-slate-950/80 p-4 text-sm text-slate-300">Students: {{ course.students }}</div>
          <div class="rounded-2xl bg-slate-950/80 p-4 text-sm text-slate-300">Duration: {{ course.duration }}</div>
        </div>

        <h4 class="mt-6 text-sm uppercase tracking-[0.3em] text-slate-500">Learning outcomes</h4>
        <ul class="mt-4 space-y-3 text-sm leading-6 text-slate-300">
          <li v-for="outcome in course.outcomes" :key="outcome">{{ outcome }}</li>
        </ul>

        <div v-if="currentUser?.role === 'student'" class="mt-8">
          <button
            v-if="!isEnrolled"
            type="button"
            class="rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-medium text-white transition hover:bg-emerald-400"
            @click="enroll"
          >
            Enroll Now
          </button>
          <div v-else class="rounded-2xl bg-emerald-500/15 px-5 py-4 text-sm font-medium text-emerald-300">
            You are enrolled in this course.
          </div>
        </div>
      </article>

      <article class="rounded-[1.75rem] border border-slate-800 bg-slate-900 p-6">
        <h3 class="text-xl font-semibold text-white">Course Editor</h3>
        <p class="mt-3 text-sm leading-6 text-slate-400">
          Instructors and admins can edit the draft title here to simulate course management.
        </p>

        <div v-if="canEdit" class="mt-6 space-y-4">
          <label class="block">
            <span class="mb-2 block text-sm font-medium text-slate-300">Draft title</span>
            <input
              v-model="editableTitle"
              type="text"
              class="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
            >
          </label>

          <button
            type="button"
            class="rounded-2xl bg-cyan-400 px-5 py-3 text-sm font-medium text-slate-950 transition hover:bg-cyan-300"
            @click="saveDraft"
          >
            Save Draft Title
          </button>

          <p v-if="savedMessage" class="rounded-2xl bg-cyan-400/10 px-4 py-3 text-sm text-cyan-300">
            {{ savedMessage }}
          </p>
        </div>

        <div v-else class="mt-6 rounded-2xl border border-slate-800 bg-slate-950/70 p-5 text-sm leading-6 text-slate-400">
          Editing is restricted to instructor and admin roles.
        </div>
      </article>
    </div>
  </section>

  <section v-else class="rounded-[2rem] border border-slate-800 bg-slate-900 p-8">
    <h2 class="text-3xl font-semibold text-white">Course not found</h2>
    <p class="mt-4 text-slate-400">The course ID in the URL does not match any available course.</p>
  </section>
</template>

<script>
import { getCourseById } from '../../data/courses'
import { getEnrollments, getStoredUser, saveEnrollments } from '../../lib/auth'

export default {
  name: 'CourseDetailView',
  data() {
    return {
      course: null,
      currentUser: getStoredUser(),
      editableTitle: '',
      savedMessage: '',
    }
  },
  computed: {
    isEnrolled() {
      return getEnrollments().includes(this.$route.params.id)
    },
    canEdit() {
      return ['instructor', 'admin'].includes(this.currentUser?.role)
    },
  },
  created() {
    this.loadCourse(this.$route.params.id)
  },
  methods: {
    loadCourse(courseId) {
      this.course = getCourseById(courseId)
      this.editableTitle = this.course?.title ?? ''
      this.savedMessage = ''
    },
    enroll() {
      const enrollments = getEnrollments()

      if (!enrollments.includes(this.$route.params.id)) {
        enrollments.push(this.$route.params.id)
        saveEnrollments(enrollments)
      }
    },
    saveDraft() {
      this.savedMessage = `Saved draft title: ${this.editableTitle}`
    },
  },
  beforeRouteUpdate(to, from, next) {
    this.loadCourse(to.params.id)
    next()
  },
}
</script>

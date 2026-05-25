<template>
  <section class="space-y-6">
    <div>
      <h1 class="text-3xl font-bold text-gray-900">Overview Analytics</h1>
      <p class="mt-2 text-sm text-gray-500">
        Simple statistics for the current school dashboard.
      </p>
    </div>

    <div class="grid gap-6 md:grid-cols-3">
      <article
        v-for="stat in stats"
        :key="stat.label"
        class="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200"
      >
        <p class="text-sm font-medium text-gray-500">{{ stat.label }}</p>
        <p class="mt-4 text-4xl font-bold text-gray-900">{{ stat.value }}</p>
        <p class="mt-2 text-sm" :class="stat.textColor">{{ stat.note }}</p>
      </article>
    </div>

    <div class="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
      <h2 class="text-xl font-semibold text-gray-900">Summary</h2>
      <div class="mt-4 grid gap-4 md:grid-cols-2">
        <div class="rounded-xl bg-blue-50 p-4">
          <p class="text-sm text-blue-700">Student to Teacher Ratio</p>
          <p class="mt-2 text-2xl font-bold text-blue-900">{{ studentTeacherRatio }}</p>
        </div>
        <div class="rounded-xl bg-emerald-50 p-4">
          <p class="text-sm text-emerald-700">Main Observation</p>
          <p class="mt-2 text-base font-medium text-emerald-900">
            Student enrollment is steady and teacher coverage is balanced.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'OverviewView',
  data() {
    return {
      students: 320,
      teachers: 24,
    }
  },
  computed: {
    totalPeople() {
      return this.students + this.teachers
    },
    studentTeacherRatio() {
      return `${Math.round(this.students / this.teachers)} : 1`
    },
    stats() {
      return [
        {
          label: 'Students',
          value: this.students,
          note: 'Active students enrolled this term',
          textColor: 'text-blue-600',
        },
        {
          label: 'Teachers',
          value: this.teachers,
          note: 'Teaching staff available today',
          textColor: 'text-emerald-600',
        },
        {
          label: 'Total People',
          value: this.totalPeople,
          note: 'Combined population in the system',
          textColor: 'text-violet-600',
        },
      ]
    },
  },
}
</script>

<template>
  <section class="space-y-8">
    <div>
      <p class="text-sm uppercase tracking-[0.3em] text-cyan-300">Profile</p>
      <h2 class="mt-3 text-4xl font-semibold text-white">Edit your account</h2>
      <p class="mt-4 max-w-3xl text-base leading-7 text-slate-400">
        This page implements a component-level route leave guard to warn about unsaved changes.
      </p>
    </div>

    <div class="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
      <article class="rounded-[1.75rem] border border-slate-800 bg-slate-900 p-6">
        <div class="flex h-16 w-16 items-center justify-center rounded-3xl bg-cyan-400 text-2xl font-semibold text-slate-950">
          {{ formData.avatar }}
        </div>
        <p class="mt-5 text-lg font-semibold text-white">{{ originalData.name }}</p>
        <p class="mt-2 capitalize text-slate-400">{{ originalData.role }}</p>
        <p class="mt-4 text-sm leading-6 text-slate-400">{{ originalData.email }}</p>
      </article>

      <form class="rounded-[1.75rem] border border-slate-800 bg-slate-900 p-6" @submit.prevent="saveProfile">
        <div class="grid gap-5 md:grid-cols-2">
          <label class="block">
            <span class="mb-2 block text-sm font-medium text-slate-300">Display name</span>
            <input
              v-model="formData.name"
              type="text"
              class="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
              @input="handleInput"
            >
          </label>

          <label class="block">
            <span class="mb-2 block text-sm font-medium text-slate-300">Email</span>
            <input
              v-model="formData.email"
              type="email"
              class="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
              @input="handleInput"
            >
          </label>
        </div>

        <label class="mt-5 block">
          <span class="mb-2 block text-sm font-medium text-slate-300">Bio</span>
          <textarea
            v-model="formData.bio"
            rows="5"
            class="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
            @input="handleInput"
          />
        </label>

        <div class="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            class="rounded-2xl bg-cyan-400 px-5 py-3 text-sm font-medium text-slate-950 transition hover:bg-cyan-300"
          >
            Save Changes
          </button>
          <span
            class="rounded-2xl px-4 py-3 text-sm"
            :class="hasUnsavedChanges ? 'bg-amber-500/15 text-amber-300' : 'bg-emerald-500/15 text-emerald-300'"
          >
            {{ hasUnsavedChanges ? 'Unsaved changes' : 'All changes saved' }}
          </span>
        </div>
      </form>
    </div>
  </section>
</template>

<script>
import { getStoredUser, updateStoredUser } from '../../lib/auth'

export default {
  name: 'ProfileView',
  data() {
    const user = getStoredUser()

    return {
      hasUnsavedChanges: false,
      originalData: { ...user },
      formData: { ...user },
    }
  },
  methods: {
    handleInput() {
      this.hasUnsavedChanges = true
    },
    saveProfile() {
      const nextUser = {
        ...this.formData,
        avatar: this.formData.name.charAt(0).toUpperCase(),
      }

      updateStoredUser(nextUser)
      this.originalData = { ...nextUser }
      this.formData = { ...nextUser }
      this.hasUnsavedChanges = false
    },
  },
  beforeRouteLeave(to, from, next) {
    if (!this.hasUnsavedChanges) {
      next()
      return
    }

    next(window.confirm('You have unsaved changes. Leave anyway?'))
  },
}
</script>

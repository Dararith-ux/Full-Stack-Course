<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { loginWithRole } from '../lib/auth'

const router = useRouter()
const route = useRoute()

const email = ref('student@elearn.test')
const password = ref('password123')
const selectedRole = ref('student')
const errorMessage = ref('')

const demoAccounts = [
  { role: 'student', email: 'student@elearn.test' },
  { role: 'instructor', email: 'instructor@elearn.test' },
  { role: 'admin', email: 'admin@elearn.test' },
]

const isFormValid = computed(() => {
  return email.value.trim() && password.value.trim().length >= 6 && selectedRole.value
})

function applyDemo(role, demoEmail) {
  selectedRole.value = role
  email.value = demoEmail
  password.value = 'password123'
}

function handleLogin() {
  if (!isFormValid.value) {
    errorMessage.value = 'Use a valid email, a password with at least 6 characters, and select a role.'
    return
  }

  loginWithRole({
    email: email.value.trim(),
    password: password.value,
    role: selectedRole.value,
  })

  const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/dashboard'
  router.push(redirect)
}
</script>

<template>
  <div class="min-h-screen bg-[linear-gradient(135deg,_#082f49_0%,_#0f172a_45%,_#020617_100%)] px-4 py-12 text-white">
    <div class="mx-auto grid min-h-[calc(100vh-6rem)] max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-2xl backdrop-blur md:grid-cols-[1.1fr_0.9fr]">
      <section class="flex flex-col justify-between p-8 md:p-12">
        <div>
          <p class="text-sm uppercase tracking-[0.35em] text-cyan-300">Week 5 Day 3</p>
          <h1 class="mt-6 max-w-md text-5xl font-semibold leading-tight">
            Sign in to the e-learning dashboard.
          </h1>
          <p class="mt-6 max-w-xl text-base leading-7 text-slate-300">
            Test the role-based experience by switching between student, instructor, and admin accounts.
          </p>
        </div>

        <div class="grid gap-4 md:grid-cols-3">
          <button
            v-for="demo in demoAccounts"
            :key="demo.role"
            type="button"
            class="rounded-2xl border border-white/10 bg-white/5 p-4 text-left transition hover:border-cyan-300 hover:bg-cyan-300/10"
            @click="applyDemo(demo.role, demo.email)"
          >
            <p class="text-sm capitalize text-cyan-300">{{ demo.role }}</p>
            <p class="mt-2 text-sm text-slate-300">{{ demo.email }}</p>
          </button>
        </div>
      </section>

      <section class="bg-white px-6 py-8 text-slate-900 md:px-10 md:py-12">
        <div class="mx-auto max-w-md">
          <p class="text-sm font-medium uppercase tracking-[0.3em] text-slate-500">Authentication</p>
          <h2 class="mt-4 text-3xl font-semibold">Welcome back</h2>
          <p class="mt-3 text-sm leading-6 text-slate-500">
            The app uses mock authentication and stores the session in localStorage.
          </p>

          <form class="mt-8 space-y-5" @submit.prevent="handleLogin">
            <label class="block">
              <span class="mb-2 block text-sm font-medium text-slate-700">Email</span>
              <input
                v-model="email"
                type="email"
                class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-cyan-500 focus:bg-white"
              >
            </label>

            <label class="block">
              <span class="mb-2 block text-sm font-medium text-slate-700">Password</span>
              <input
                v-model="password"
                type="password"
                class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-cyan-500 focus:bg-white"
              >
            </label>

            <fieldset>
              <legend class="mb-3 text-sm font-medium text-slate-700">Select role</legend>
              <div class="grid gap-3">
                <label
                  v-for="role in ['student', 'instructor', 'admin']"
                  :key="role"
                  class="flex cursor-pointer items-center justify-between rounded-2xl border px-4 py-3 transition"
                  :class="selectedRole === role ? 'border-cyan-500 bg-cyan-50' : 'border-slate-200 bg-white hover:border-slate-300'"
                >
                  <div>
                    <p class="font-medium capitalize text-slate-900">{{ role }}</p>
                    <p class="text-sm text-slate-500">
                      {{
                        role === 'student'
                          ? 'Access learning, profile, and enrollment'
                          : role === 'instructor'
                            ? 'Manage courses and view analytics'
                            : 'Full system access including user management'
                      }}
                    </p>
                  </div>
                  <input v-model="selectedRole" type="radio" :value="role" class="h-4 w-4 accent-cyan-600">
                </label>
              </div>
            </fieldset>

            <p v-if="errorMessage" class="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {{ errorMessage }}
            </p>

            <button
              type="submit"
              class="w-full rounded-2xl bg-slate-950 px-4 py-3 font-medium text-white transition hover:bg-cyan-600"
            >
              Sign In
            </button>
          </form>
        </div>
      </section>
    </div>
  </div>
</template>

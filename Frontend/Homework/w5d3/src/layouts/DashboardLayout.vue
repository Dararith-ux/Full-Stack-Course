<script setup>
import { computed } from 'vue'
import { RouterLink, RouterView, useRoute, useRouter } from 'vue-router'
import { getStoredUser, logout } from '../lib/auth'

const router = useRouter()
const route = useRoute()

const user = computed(() => getStoredUser())

const menuItems = computed(() => {
  const role = user.value?.role

  const allItems = [
    { label: 'Dashboard', icon: '📊', name: 'dashboard-home', roles: ['student', 'instructor', 'admin'] },
    { label: 'Courses', icon: '📚', name: 'courses', roles: ['student', 'instructor', 'admin'] },
    { label: 'My Learning', icon: '🎓', name: 'my-learning', roles: ['student'] },
    { label: 'Teach', icon: '👨‍🏫', name: 'teach', roles: ['instructor', 'admin'] },
    { label: 'Analytics', icon: '📈', name: 'analytics', roles: ['instructor', 'admin'] },
    { label: 'Users', icon: '👥', name: 'users', roles: ['admin'] },
    { label: 'Profile', icon: '👤', name: 'profile', roles: ['student', 'instructor', 'admin'] },
  ]

  return allItems.filter((item) => item.roles.includes(role))
})

function handleLogout() {
  logout()
  router.push({ name: 'login' })
}
</script>

<template>
  <div class="min-h-screen bg-slate-950 text-slate-100">
    <div class="mx-auto flex min-h-screen max-w-7xl flex-col lg:flex-row">
      <aside class="border-b border-slate-800 bg-slate-900/90 lg:min-h-screen lg:w-80 lg:border-r lg:border-b-0">
        <div class="flex h-full flex-col p-6">
          <div>
            <p class="text-sm uppercase tracking-[0.3em] text-cyan-300">E-Learning Platform</p>
            <h1 class="mt-3 text-3xl font-semibold text-white">Learning Dashboard</h1>
            <p class="mt-3 text-sm leading-6 text-slate-400">
              Role-based navigation, protected pages, and nested routes for the homework brief.
            </p>
          </div>

          <nav class="mt-8 grid gap-2">
            <RouterLink
              v-for="item in menuItems"
              :key="item.name"
              :to="{ name: item.name }"
              class="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
              :class="route.name === item.name ? 'bg-cyan-400 text-slate-950 hover:bg-cyan-300' : ''"
            >
              <span class="text-lg">{{ item.icon }}</span>
              <span>{{ item.label }}</span>
            </RouterLink>
          </nav>

          <div class="mt-8 rounded-3xl border border-slate-800 bg-slate-950/70 p-5">
            <div class="flex items-center gap-4">
              <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400 text-lg font-bold text-slate-950">
                {{ user?.avatar }}
              </div>
              <div>
                <p class="font-medium text-white">{{ user?.name }}</p>
                <p class="text-sm capitalize text-slate-400">{{ user?.role }}</p>
              </div>
            </div>
            <p class="mt-4 text-sm leading-6 text-slate-400">{{ user?.email }}</p>
            <button
              type="button"
              class="mt-5 w-full rounded-2xl border border-slate-700 px-4 py-3 text-sm font-medium text-white transition hover:border-cyan-300 hover:text-cyan-300"
              @click="handleLogout"
            >
              Logout
            </button>
          </div>
        </div>
      </aside>

      <main class="flex-1 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.14),_transparent_36%),linear-gradient(180deg,_#020617_0%,_#0f172a_100%)]">
        <div class="p-6 md:p-10">
          <RouterView />
        </div>
      </main>
    </div>
  </div>
</template>

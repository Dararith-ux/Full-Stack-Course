<script setup>
const users = [
  { name: 'Sok Chan', role: 'student', status: 'Active' },
  { name: 'Rina Chen', role: 'instructor', status: 'Active' },
  { name: 'Mina Sok', role: 'instructor', status: 'Pending Review' },
  { name: 'Platform Support', role: 'admin', status: 'Active' },
]
</script>

<template>
  <section class="space-y-8">
    <div>
      <p class="text-sm uppercase tracking-[0.3em] text-cyan-300">User Management</p>
      <h2 class="mt-3 text-4xl font-semibold text-white">Admin control panel</h2>
      <p class="mt-4 max-w-3xl text-base leading-7 text-slate-400">
        This page is restricted to admins and demonstrates role-based route access.
      </p>
    </div>

    <div class="overflow-hidden rounded-[1.75rem] border border-slate-800 bg-slate-900">
      <table class="min-w-full divide-y divide-slate-800 text-left">
        <thead class="bg-slate-950/70 text-sm uppercase tracking-[0.2em] text-slate-400">
          <tr>
            <th class="px-6 py-4">User</th>
            <th class="px-6 py-4">Role</th>
            <th class="px-6 py-4">Status</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-800 text-sm text-slate-200">
          <tr v-for="user in users" :key="user.name">
            <td class="px-6 py-4">{{ user.name }}</td>
            <td class="px-6 py-4 capitalize">{{ user.role }}</td>
            <td class="px-6 py-4">{{ user.status }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

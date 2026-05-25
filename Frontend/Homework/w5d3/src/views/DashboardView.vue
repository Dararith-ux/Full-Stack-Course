<!-- DashboardLayout.vue -->
<template>
  <div class="flex h-screen bg-gray-100">
    <!-- Sidebar -->
    <aside class="w-64 bg-gray-800 text-white">
      <div class="p-6">
        <nav class="space-y-2">
          <router-link to="/dashboard/" class="block px-4 py-2 rounded hover:bg-gray-700 transition">
            Dashboard
          </router-link>
          <router-link to="/dashboard/courses" class="block px-4 py-2 rounded hover:bg-gray-700 transition">
            Courses
          </router-link>
          <router-link to="/dashboard/teachers" class="block px-4 py-2 rounded hover:bg-gray-700 transition">
            Teachers
          </router-link>
          <router-link to="/dashboard/analytics" class="block px-4 py-2 rounded hover:bg-gray-700 transition">
            Analytics
          </router-link>
          <router-link to="/dashboard/profile" class="block px-4 py-2 rounded hover:bg-gray-700 transition">
            Profile
          </router-link>
        </nav>
      </div>
    </aside>

    <!-- Main Content Area -->
    <main class="flex-1 overflow-y-auto">
      <div class="p-8">
        <!-- Child routes render here -->
        <router-view />
      </div>
    </main>
  </div>
</template>

<script>
export default {
  name: 'DashboardLayout'
}
</script>
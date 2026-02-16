<template>
  <div class="flex h-screen bg-gray-100">
    <!-- Sidebar -->
    <aside class="w-64 bg-gray-800 text-white flex flex-col">
      <div class="p-6">
        <h1 class="text-2xl font-bold mb-8">📊 Admin Panel</h1>
        
        <nav class="space-y-2">
          <router-link 
            to="/dashboard/overview"
            class="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-700 transition">
            <span>📈</span>
            <span>Overview</span>
          </router-link>
          
          <router-link 
            to="/dashboard/users"
            class="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-700 transition">
            <span>👥</span>
            <span>Users</span>
          </router-link>
          
          <router-link 
            to="/dashboard/products"
            class="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-700 transition">
            <span>📦</span>
            <span>Products</span>
          </router-link>
          
          <router-link 
            to="/dashboard/settings"
            class="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-700 transition">
            <span>⚙️</span>
            <span>Settings</span>
          </router-link>
        </nav>
      </div>
      
      <!-- User Info -->
      <div class="mt-auto p-6 border-t border-gray-700">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-lg">
            {{ currentUser.name.charAt(0) }}
          </div>
          <div>
            <p class="font-semibold">{{ currentUser.name }}</p>
            <p class="text-sm text-gray-400">{{ currentUser.role }}</p>
          </div>
        </div>
        <button 
          @click="logout"
          class="w-full px-4 py-2 bg-red-600 rounded-lg hover:bg-red-700 transition">
          Logout
        </button>
      </div>
    </aside>
    
    <!-- Main Content -->
    <main class="flex-1 overflow-y-auto">
      <!-- Header -->
      <header class="bg-white shadow-sm">
        <div class="px-8 py-4">
          <h2 class="text-2xl font-bold text-gray-800">{{ pageTitle }}</h2>
        </div>
      </header>
      
      <!-- Page Content -->
      <div class="p-8">
        <router-view />
      </div>
    </main>
  </div>
</template>

<script>
export default {
  name: 'DashboardLayout',
  computed: {
    currentUser() {
      return JSON.parse(localStorage.getItem('user') || '{"name":"Guest","role":"user"}')
    },
    pageTitle() {
      return this.$route.meta.title || 'Dashboard'
    }
  },
  methods: {
    logout() {
      localStorage.removeItem('user')
      localStorage.removeItem('token')
      this.$router.push('/login')
    }
  }
}
</script>

<style>
</style>
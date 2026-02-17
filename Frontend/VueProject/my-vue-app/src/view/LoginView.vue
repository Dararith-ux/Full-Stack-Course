<template>
  <div class="min-h-screen bg-gray-100 flex items-center justify-center p-4">
    <div class="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
      <h1 class="text-3xl font-bold text-gray-800 mb-2 text-center">Welcome Back</h1>
      <p class="text-gray-600 mb-8 text-center">Sign in to access your dashboard</p>
      
      <form @submit.prevent="handleLogin" class="space-y-6">
        <div>
          <label class="block text-gray-700 font-medium mb-2">Email</label>
          <input 
            v-model="email"
            type="email"
            required
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500">
        </div>
        
        <div>
          <label class="block text-gray-700 font-medium mb-2">Password</label>
          <input 
            v-model="password"
            type="password"
            required
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500">
        </div>
        
        <div class="flex items-center gap-2">
          <input 
            v-model="isAdmin"
            type="checkbox"
            id="admin"
            class="w-4 h-4">
          <label for="admin" class="text-gray-700">Login as Admin</label>
        </div>
        
        <button 
          type="submit"
          class="w-full px-6 py-3 bg-emerald-500 text-white font-semibold rounded-lg hover:bg-emerald-600 transition">
          Sign In
        </button>
      </form>
      
      <p class="text-sm text-gray-600 mt-6 text-center">
        Demo: Any email/password works
      </p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LoginView',
  data() {
    return {
      email: '',
      password: '',
      isAdmin: false
    }
  },
  methods: {
    handleLogin() {
      // Simulate login
      const user = {
        name: this.email.split('@')[0],
        email: this.email,
        role: this.isAdmin ? 'admin' : 'user',
        token: 'fake-jwt-token-' + Date.now()
      }
      
      // Store user data
      localStorage.setItem('user', JSON.stringify(user))
      localStorage.setItem('token', user.token)
      
      // Redirect to intended page or dashboard
      const redirect = this.$route.query.redirect || '/dashboard'
      this.$router.push(redirect)
    }
  }
}
</script>
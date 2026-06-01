# Week 5 Day 5 - Homework Assignment

## Full-Stack Social Media Platform (Week 5 Capstone)

---

## 📋 Problem

Build a **complete social media platform** that combines everything learned in Week 5: Vue Router (nested routes, dynamic routes, guards) and Pinia (multiple stores, composition, persistence). This is your Week 5 capstone project demonstrating mastery of Vue 3 ecosystem.

Your application must include:

### **1. Multiple Pinia Stores (Store Composition)**
- **Auth Store**: User authentication, profile management
- **Posts Store**: Create/edit/delete posts, likes, shares
- **Users Store**: User directory, following/followers
- **Notifications Store**: Real-time activity notifications
- **UI Store**: Theme, modals, loading states

### **2. Vue Router Features**
- **Nested Routes**: Dashboard layout with sidebar
- **Dynamic Routes**: User profiles (`/users/:username`), post details (`/posts/:id`)
- **Navigation Guards**: Protected routes, authentication flow
- **Route Meta**: Page titles, permissions, analytics

### **3. Core Features**
- User authentication (login/register/logout)
- Create text posts with images (emoji placeholders)
- Like and share posts
- Comment on posts
- Follow/unfollow users
- User profiles with followers/following counts
- Feed with filters (all, following, trending)
- Notifications for interactions
- Search users and posts
- Dark/light theme toggle

### **4. Data Persistence**
- LocalStorage for auth tokens
- LocalStorage for posts (mock backend)
- Session persistence

**Save as**: `week5-day5-homework` folder in your repository

---

## 🎯 End Result

### **Home Feed**
```
┌────────────────────────────────────────────────┐
│ 🌐 SocialHub  [Home] [Explore] [Profile] [🔔3]│
├────┬───────────────────────────────────────────┤
│    │ Feed: [All ▾] [Following] [Trending]     │
│ 📝 │ ─────────────────────────────────────────│
│ 👥 │ ┌────────────────────────────────────┐  │
│ 🔔 │ │ 😊 John Doe  @johndoe  • 2h ago    │  │
│ 👤 │ │ Just launched my new project! 🚀   │  │
│    │ │ Check it out...                    │  │
│    │ │ 👍 42  💬 12  🔄 5                 │  │
│    │ └────────────────────────────────────┘  │
│    │ ┌────────────────────────────────────┐  │
│    │ │ 🎨 Jane Smith  @jane  • 5h ago     │  │
│    │ │ Beautiful sunset today! 🌅         │  │
│    │ │ 👍 89  💬 23  🔄 15                │  │
│    │ └────────────────────────────────────┘  │
└────┴───────────────────────────────────────────┘
```

### **User Profile**
```
┌────────────────────────────────────────────────┐
│ 👤 John Doe (@johndoe)                        │
│ Web Developer | Vue.js Enthusiast              │
│ Joined Jan 2026                                │
│                                                │
│ [42 Posts] [1.2K Followers] [234 Following]   │
│ [✓ Following] [Message]                       │
├────────────────────────────────────────────────┤
│ Posts  |  Likes  |  Replies                   │
├────────────────────────────────────────────────┤
│ (User's posts feed...)                         │
└────────────────────────────────────────────────┘
```

---

## 💡 Hints

### **Getting Started:**

```bash
cd modules/2-frontend/homeworks
npm create vue@latest week5-day5-homework
# Select: Vue Router ✅, Pinia ✅, others ❌
cd week5-day5-homework
npm install
```

### **Project Structure:**

```
src/
├── stores/
│   ├── auth.js           # Authentication & current user
│   ├── posts.js          # Posts management
│   ├── users.js          # Users directory
│   ├── notifications.js  # Activity notifications
│   └── ui.js             # UI state (theme, modals)
├── plugins/
│   └── persistPlugin.js  # LocalStorage persistence
├── layouts/
│   └── DashboardLayout.vue
├── views/
│   ├── HomeView.vue      # Landing page
│   ├── LoginView.vue
│   ├── RegisterView.vue
│   ├── FeedView.vue      # Main feed
│   ├── PostDetailView.vue
│   ├── ProfileView.vue   # User profile (dynamic route)
│   ├── ExploreView.vue   # Discover users/posts
│   └── NotificationsView.vue
├── components/
│   ├── PostCard.vue
│   ├── PostForm.vue
│   ├── CommentSection.vue
│   ├── UserCard.vue
│   ├── Navbar.vue
│   └── NotificationBell.vue
└── router/
    └── index.js
```

---

## 🔑 Store Implementations

### **Auth Store:**

```javascript
// stores/auth.js
import { defineStore } from 'pinia'
import { usePostsStore } from './posts'
import { useUsersStore } from './users'
import { useNotificationsStore } from './notifications'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    currentUser: null,
    token: null,
    isLoading: false
  }),
  
  getters: {
    isLoggedIn: (state) => !!state.token,
    username: (state) => state.currentUser?.username || '',
    userAvatar: (state) => state.currentUser?.avatar || '👤'
  },
  
  actions: {
    async register(userData) {
      this.isLoading = true
      
      // Mock registration
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const user = {
        id: Date.now(),
        name: userData.name,
        username: userData.username.toLowerCase(),
        email: userData.email,
        avatar: userData.name.charAt(0).toUpperCase(),
        bio: '',
        joinDate: new Date().toISOString(),
        followers: [],
        following: []
      }
      
      this.currentUser = user
      this.token = 'token-' + Date.now()
      this.isLoading = false
      
      // Add to users store
      const usersStore = useUsersStore()
      usersStore.addUser(user)
      
      // Show welcome notification
      const notifStore = useNotificationsStore()
      notifStore.add(`Welcome to SocialHub, ${user.name}!`, 'success')
      
      return user
    },
    
    async login(credentials) {
      this.isLoading = true
      
      // Mock authentication
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const usersStore = useUsersStore()
      const user = usersStore.users.find(u => 
        u.email === credentials.email || 
        u.username === credentials.username
      )
      
      if (user) {
        this.currentUser = user
        this.token = 'token-' + Date.now()
        
        // Load user's feed
        const postsStore = usePostsStore()
        postsStore.loadPosts()
        
        // Load notifications
        const notifStore = useNotificationsStore()
        notifStore.loadNotifications()
        
        this.isLoading = false
        return user
      } else {
        this.isLoading = false
        throw new Error('Invalid credentials')
      }
    },
    
    logout() {
      this.currentUser = null
      this.token = null
      
      // Clear other stores
      const postsStore = usePostsStore()
      const notifStore = useNotificationsStore()
      
      postsStore.clearPosts()
      notifStore.clearNotifications()
    },
    
    updateProfile(updates) {
      if (this.currentUser) {
        this.currentUser = { ...this.currentUser, ...updates }
        
        // Update in users store
        const usersStore = useUsersStore()
        usersStore.updateUser(this.currentUser.id, updates)
      }
    }
  }
}, {
  persist: {
    paths: ['currentUser', 'token']
  }
})
```

### **Posts Store:**

```javascript
// stores/posts.js
import { defineStore } from 'pinia'
import { useAuthStore } from './auth'
import { useNotificationsStore } from './notifications'

export const usePostsStore = defineStore('posts', {
  state: () => ({
    posts: [],
    feed: 'all', // 'all', 'following', 'trending'
    isLoading: false
  }),
  
  getters: {
    filteredPosts() {
      const authStore = useAuthStore()
      
      if (this.feed === 'following') {
        const followingIds = authStore.currentUser?.following || []
        return this.posts
          .filter(p => followingIds.includes(p.authorId))
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      }
      
      if (this.feed === 'trending') {
        return [...this.posts]
          .sort((a, b) => (b.likes + b.shares * 2) - (a.likes + a.shares * 2))
      }
      
      return [...this.posts].sort((a, b) => 
        new Date(b.createdAt) - new Date(a.createdAt)
      )
    },
    
    getPostById: (state) => {
      return (id) => state.posts.find(p => p.id === id)
    },
    
    getUserPosts: (state) => {
      return (userId) => state.posts
        .filter(p => p.authorId === userId)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    }
  },
  
  actions: {
    loadPosts() {
      // Load from localStorage or set defaults
      const saved = localStorage.getItem('social-posts')
      if (saved) {
        this.posts = JSON.parse(saved)
      } else {
        this.posts = this.getDefaultPosts()
      }
    },
    
    getDefaultPosts() {
      return [
        {
          id: 1,
          authorId: 1,
          authorName: 'Demo User',
          authorUsername: 'demo',
          authorAvatar: 'D',
          content: 'Welcome to SocialHub! This is your first post. 🎉',
          image: null,
          likes: 5,
          shares: 2,
          comments: [],
          likedBy: [],
          createdAt: new Date().toISOString()
        }
      ]
    },
    
    createPost(postData) {
      const authStore = useAuthStore()
      
      const newPost = {
        id: Date.now(),
        authorId: authStore.currentUser.id,
        authorName: authStore.currentUser.name,
        authorUsername: authStore.currentUser.username,
        authorAvatar: authStore.currentUser.avatar,
        content: postData.content,
        image: postData.image || null,
        likes: 0,
        shares: 0,
        comments: [],
        likedBy: [],
        createdAt: new Date().toISOString()
      }
      
      this.posts.unshift(newPost)
      this.savePosts()
      
      return newPost
    },
    
    deletePost(postId) {
      this.posts = this.posts.filter(p => p.id !== postId)
      this.savePosts()
    },
    
    likePost(postId) {
      const authStore = useAuthStore()
      const notifStore = useNotificationsStore()
      
      const post = this.posts.find(p => p.id === postId)
      if (post) {
        const userId = authStore.currentUser.id
        const likeIndex = post.likedBy.indexOf(userId)
        
        if (likeIndex === -1) {
          // Like
          post.likes++
          post.likedBy.push(userId)
          
          // Notify author
          if (post.authorId !== userId) {
            notifStore.add(
              `${authStore.currentUser.name} liked your post`,
              'like',
              post.id
            )
          }
        } else {
          // Unlike
          post.likes--
          post.likedBy.splice(likeIndex, 1)
        }
        
        this.savePosts()
      }
    },
    
    sharePost(postId) {
      const authStore = useAuthStore()
      const notifStore = useNotificationsStore()
      
      const post = this.posts.find(p => p.id === postId)
      if (post) {
        post.shares++
        this.savePosts()
        
        // Notify author
        if (post.authorId !== authStore.currentUser.id) {
          notifStore.add(
            `${authStore.currentUser.name} shared your post`,
            'share',
            post.id
          )
        }
      }
    },
    
    addComment(postId, commentText) {
      const authStore = useAuthStore()
      const notifStore = useNotificationsStore()
      
      const post = this.posts.find(p => p.id === postId)
      if (post) {
        const comment = {
          id: Date.now(),
          authorId: authStore.currentUser.id,
          authorName: authStore.currentUser.name,
          authorUsername: authStore.currentUser.username,
          authorAvatar: authStore.currentUser.avatar,
          text: commentText,
          createdAt: new Date().toISOString()
        }
        
        post.comments.push(comment)
        this.savePosts()
        
        // Notify post author
        if (post.authorId !== authStore.currentUser.id) {
          notifStore.add(
            `${authStore.currentUser.name} commented on your post`,
            'comment',
            post.id
          )
        }
      }
    },
    
    setFeed(feed) {
      this.feed = feed
    },
    
    clearPosts() {
      this.posts = []
    },
    
    savePosts() {
      localStorage.setItem('social-posts', JSON.stringify(this.posts))
    }
  }
}, {
  persist: {
    paths: ['posts']
  }
})
```

### **Users Store:**

```javascript
// stores/users.js
import { defineStore } from 'pinia'
import { useAuthStore } from './auth'
import { useNotificationsStore } from './notifications'

export const useUsersStore = defineStore('users', {
  state: () => ({
    users: [],
    searchQuery: ''
  }),
  
  getters: {
    allUsers: (state) => state.users,
    
    searchResults: (state) => {
      if (!state.searchQuery) return state.users
      
      const query = state.searchQuery.toLowerCase()
      return state.users.filter(u => 
        u.name.toLowerCase().includes(query) ||
        u.username.toLowerCase().includes(query)
      )
    },
    
    getUserByUsername: (state) => {
      return (username) => state.users.find(u => 
        u.username.toLowerCase() === username.toLowerCase()
      )
    },
    
    getUserById: (state) => {
      return (id) => state.users.find(u => u.id === id)
    },
    
    suggestedUsers() {
      const authStore = useAuthStore()
      if (!authStore.currentUser) return []
      
      const following = authStore.currentUser.following || []
      return this.users
        .filter(u => u.id !== authStore.currentUser.id && !following.includes(u.id))
        .slice(0, 5)
    }
  },
  
  actions: {
    addUser(user) {
      if (!this.users.find(u => u.id === user.id)) {
        this.users.push(user)
        this.saveUsers()
      }
    },
    
    updateUser(userId, updates) {
      const user = this.users.find(u => u.id === userId)
      if (user) {
        Object.assign(user, updates)
        this.saveUsers()
      }
    },
    
    followUser(userId) {
      const authStore = useAuthStore()
      const notifStore = useNotificationsStore()
      
      if (!authStore.currentUser) return
      
      const currentUser = authStore.currentUser
      const targetUser = this.getUserById(userId)
      
      if (!currentUser.following) currentUser.following = []
      if (!targetUser.followers) targetUser.followers = []
      
      if (!currentUser.following.includes(userId)) {
        currentUser.following.push(userId)
        targetUser.followers.push(currentUser.id)
        
        authStore.currentUser = { ...currentUser }
        this.updateUser(userId, { followers: targetUser.followers })
        
        // Notify target user
        notifStore.add(
          `${currentUser.name} started following you`,
          'follow',
          null
        )
      }
    },
    
    unfollowUser(userId) {
      const authStore = useAuthStore()
      
      if (!authStore.currentUser) return
      
      const currentUser = authStore.currentUser
      const targetUser = this.getUserById(userId)
      
      if (currentUser.following) {
        currentUser.following = currentUser.following.filter(id => id !== userId)
        authStore.currentUser = { ...currentUser }
      }
      
      if (targetUser && targetUser.followers) {
        targetUser.followers = targetUser.followers.filter(id => id !== currentUser.id)
        this.updateUser(userId, { followers: targetUser.followers })
      }
    },
    
    setSearchQuery(query) {
      this.searchQuery = query
    },
    
    saveUsers() {
      localStorage.setItem('social-users', JSON.stringify(this.users))
    },
    
    loadUsers() {
      const saved = localStorage.getItem('social-users')
      if (saved) {
        this.users = JSON.parse(saved)
      }
    }
  }
}, {
  persist: {
    paths: ['users']
  }
})
```

### **Notifications Store:**

```javascript
// stores/notifications.js
import { defineStore } from 'pinia'

export const useNotificationsStore = defineStore('notifications', {
  state: () => ({
    notifications: []
  }),
  
  getters: {
    unreadCount: (state) => {
      return state.notifications.filter(n => !n.read).length
    },
    
    recent: (state) => {
      return state.notifications
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 10)
    }
  },
  
  actions: {
    add(message, type, postId = null) {
      const notification = {
        id: Date.now(),
        message,
        type, // 'like', 'comment', 'share', 'follow', 'success', 'error'
        postId,
        read: false,
        createdAt: new Date().toISOString()
      }
      
      this.notifications.unshift(notification)
      this.saveNotifications()
    },
    
    markAsRead(id) {
      const notif = this.notifications.find(n => n.id === id)
      if (notif) {
        notif.read = true
        this.saveNotifications()
      }
    },
    
    markAllAsRead() {
      this.notifications.forEach(n => n.read = true)
      this.saveNotifications()
    },
    
    remove(id) {
      this.notifications = this.notifications.filter(n => n.id !== id)
      this.saveNotifications()
    },
    
    clearNotifications() {
      this.notifications = []
      this.saveNotifications()
    },
    
    loadNotifications() {
      const saved = localStorage.getItem('social-notifications')
      if (saved) {
        this.notifications = JSON.parse(saved)
      }
    },
    
    saveNotifications() {
      localStorage.setItem('social-notifications', JSON.stringify(this.notifications))
    }
  }
}, {
  persist: {
    paths: ['notifications']
  }
})
```

---

## 📐 Component Examples

### **PostCard Component:**

```vue
<!-- components/PostCard.vue -->
<template>
  <div class="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
    <!-- Post Header -->
    <div class="flex items-start gap-4 mb-4">
      <router-link :to="`/users/${post.authorUsername}`">
        <div class="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
          {{ post.authorAvatar }}
        </div>
      </router-link>
      
      <div class="flex-1">
        <div class="flex items-center gap-2">
          <router-link 
            :to="`/users/${post.authorUsername}`"
            class="font-bold text-gray-800 hover:text-emerald-600">
            {{ post.authorName }}
          </router-link>
          <span class="text-gray-500">@{{ post.authorUsername }}</span>
          <span class="text-gray-400">•</span>
          <span class="text-gray-500 text-sm">{{ timeAgo(post.createdAt) }}</span>
        </div>
        
        <!-- Delete button (if author) -->
        <button 
          v-if="post.authorId === auth.currentUser?.id"
          @click="deletePost"
          class="text-red-600 hover:text-red-700 text-sm mt-1">
          Delete
        </button>
      </div>
    </div>
    
    <!-- Post Content -->
    <router-link :to="`/posts/${post.id}`" class="block mb-4">
      <p class="text-gray-800 text-lg whitespace-pre-wrap">{{ post.content }}</p>
      <div v-if="post.image" class="mt-3 text-6xl">{{ post.image }}</div>
    </router-link>
    
    <!-- Post Actions -->
    <div class="flex items-center gap-6 pt-4 border-t">
      <button 
        @click="posts.likePost(post.id)"
        :class="hasLiked ? 'text-red-500' : 'text-gray-600'"
        class="flex items-center gap-2 hover:text-red-500 transition">
        <span class="text-xl">{{ hasLiked ? '❤️' : '🤍' }}</span>
        <span>{{ post.likes }}</span>
      </button>
      
      <router-link 
        :to="`/posts/${post.id}`"
        class="flex items-center gap-2 text-gray-600 hover:text-blue-500 transition">
        <span class="text-xl">💬</span>
        <span>{{ post.comments.length }}</span>
      </router-link>
      
      <button 
        @click="posts.sharePost(post.id)"
        class="flex items-center gap-2 text-gray-600 hover:text-emerald-500 transition">
        <span class="text-xl">🔄</span>
        <span>{{ post.shares }}</span>
      </button>
    </div>
  </div>
</template>

<script>
import { useAuthStore } from '@/stores/auth'
import { usePostsStore } from '@/stores/posts'

export default {
  props: {
    post: { type: Object, required: true }
  },
  setup() {
    const auth = useAuthStore()
    const posts = usePostsStore()
    return { auth, posts }
  },
  computed: {
    hasLiked() {
      return this.post.likedBy.includes(this.auth.currentUser?.id)
    }
  },
  methods: {
    deletePost() {
      if (confirm('Delete this post?')) {
        this.posts.deletePost(this.post.id)
      }
    },
    timeAgo(dateString) {
      const seconds = Math.floor((new Date() - new Date(dateString)) / 1000)
      if (seconds < 60) return 'just now'
      const minutes = Math.floor(seconds / 60)
      if (minutes < 60) return `${minutes}m ago`
      const hours = Math.floor(minutes / 60)
      if (hours < 24) return `${hours}h ago`
      const days = Math.floor(hours / 24)
      return `${days}d ago`
    }
  }
}
</script>
```

---

## ✅ Grading Criteria (Total: 100%)

### **Pinia Stores (35%)**
- **Auth Store (10%)**: Login, register, logout, profile updates
- **Posts Store (10%)**: CRUD operations, likes, comments, shares
- **Users Store (8%)**: Follow/unfollow, search, user management
- **Notifications Store (4%)**: Add, read, clear notifications
- **UI Store (3%)**: Theme toggle, modal state

### **Vue Router (20%)**
- **Route Configuration (8%)**: Nested routes, dynamic routes, redirects
- **Navigation Guards (7%)**: Auth guards, protected routes
- **Route Meta (5%)**: Page titles, permissions

### **Features (25%)**
- **Authentication Flow (8%)**: Register, login, logout, persistence
- **Post Management (8%)**: Create, delete, like, share, comment
- **User Interactions (5%)**: Follow/unfollow, profile views
- **Notifications (4%)**: Real-time updates, unread count

### **Code Quality (15%)**
- **Store Composition (5%)**: Stores using other stores correctly
- **Component Organization (5%)**: Reusable, clean components
- **Error Handling (5%)**: Graceful failures, user feedback

### **UI/UX (5%)**
- **Design (3%)**: Professional, responsive, Tailwind CSS
- **User Experience (2%)**: Smooth interactions, loading states

### **Bonus Points (up to +30%)**
- Image upload with preview (+10)
- Hashtags with search (+10)
- Direct messaging (+15)
- Story/highlights feature (+15)
- Real-time updates (polling) (+10)
- Advanced search filters (+5)

**Maximum: 130%**

---

## 📤 Submission

1. Create project in `modules/2-frontend/homeworks/week5-day5-homework/`
2. Implement all 5 stores with composition
3. Implement all routes with guards
4. Create all views and components
5. Add persistence plugin
6. Test thoroughly (register, post, like, follow, etc.)
7. Create README.md with:
   - Project overview
   - Features implemented
   - Store architecture diagram
   - How to run
   - Test accounts
8. Push to GitHub and submit link

---

## 📋 Checklist

- [ ] 5 Pinia stores created and working
- [ ] Store composition (stores accessing each other)
- [ ] Persistence plugin implemented
- [ ] Nested routes for dashboard layout
- [ ] Dynamic routes for users and posts
- [ ] Navigation guards for authentication
- [ ] Register/login/logout flow
- [ ] Create/delete posts
- [ ] Like/share/comment on posts
- [ ] Follow/unfollow users
- [ ] User profiles with stats
- [ ] Notifications with unread count
- [ ] Theme toggle (light/dark)
- [ ] Search users
- [ ] Feed filters (all/following/trending)
- [ ] All styling with Tailwind CSS
- [ ] Responsive design
- [ ] README with documentation
- [ ] No console errors
- [ ] Pushed to GitHub

---

## 🎓 Learning Outcomes

By completing this capstone, you have:

✅ Mastered Vue Router (all features)  
✅ Mastered Pinia state management  
✅ Built complex store relationships  
✅ Implemented authentication flows  
✅ Created production-ready Vue apps  
✅ Understood full Vue 3 ecosystem  
✅ Ready for real-world projects  

**Congratulations on completing Week 5! You're now a Vue 3 expert! 🎉**

---

**Deadline**: Submit within 72 hours  
**Good luck with your capstone project! 🚀**

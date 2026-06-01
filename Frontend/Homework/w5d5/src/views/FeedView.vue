<template>
  <div class="mx-auto max-w-5xl">
    <div class="grid gap-6 lg:grid-cols-[minmax(0,2fr)_320px]">
      <section class="space-y-6">
        <div class="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 class="text-3xl font-semibold text-slate-900">Home Feed</h1>
              <p class="mt-1 text-sm text-slate-500">
                Switch between all posts, people you follow, and trending conversations.
              </p>
            </div>

            <div class="flex flex-wrap gap-2">
              <button
                v-for="option in feedOptions"
                :key="option.value"
                @click="postsStore.setFeed(option.value)"
                class="rounded-full px-4 py-2 text-sm font-semibold transition"
                :class="postsStore.feed === option.value
                  ? 'bg-slate-900 text-white'
                  : 'border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900'"
              >
                {{ option.label }}
              </button>
            </div>
          </div>
        </div>

        <PostCard
          v-for="post in postsStore.filteredPosts"
          :key="post.id"
          :post="post"
          :current-user-id="authStore.currentUser?.id"
          @like-post="postsStore.likePost"
          @share-post="postsStore.sharePost"
          @comment-post="handleComment"
          @delete-post="postsStore.deletePost"
        />

        <div
          v-if="!postsStore.filteredPosts.length"
          class="rounded-[28px] border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500"
        >
          No posts match this feed yet.
        </div>
      </section>

      <aside class="space-y-6">
        <div class="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
          <p class="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
            Signed In
          </p>
          <div class="mt-4 flex items-center gap-3">
            <div class="flex h-14 w-14 items-center justify-center rounded-full bg-sky-100 text-xl font-semibold text-sky-700">
              {{ authStore.currentUser?.avatar }}
            </div>
            <div>
              <h2 class="font-semibold text-slate-900">{{ authStore.currentUser?.name }}</h2>
              <p class="text-sm text-slate-500">@{{ authStore.currentUser?.username }}</p>
            </div>
          </div>
        </div>

        <div class="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
          <p class="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
            Suggested Connections
          </p>
          <div class="mt-4 space-y-4">
            <RouterLink
              v-for="user in suggestedUsers"
              :key="user.id"
              :to="`/social-hub/users/${user.username}`"
              class="flex items-center justify-between gap-3 rounded-2xl bg-slate-50 px-3 py-3 transition hover:bg-slate-100"
            >
              <div class="flex items-center gap-3">
                <div class="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 font-semibold text-amber-700">
                  {{ user.avatar }}
                </div>
                <div>
                  <p class="text-sm font-semibold text-slate-900">{{ user.name }}</p>
                  <p class="text-xs text-slate-500">@{{ user.username }}</p>
                </div>
              </div>
              <span class="text-xs font-medium text-slate-400">View</span>
            </RouterLink>
          </div>
        </div>
      </aside>
    </div>
  </div>
</template>

<script>
import { usePostsStore } from "@/stores/posts";
import { useAuthStore } from "@/stores/auth";
import { useUserStore } from "@/stores/user";
import PostCard from "@/components/PostCard.vue";

export default {
  name: "FeedView",
  components: {
    PostCard
  },
  setup() {
    const postsStore = usePostsStore();
    const authStore = useAuthStore();
    const userStore = useUserStore();
    return { postsStore, authStore, userStore };
  },
  data() {
    return {
      feedOptions: [
        { label: "All", value: "all" },
        { label: "Following", value: "following" },
        { label: "Trending", value: "trending" }
      ]
    };
  },
  computed: {
    suggestedUsers() {
      return this.userStore.users
        .filter((user) => user.id !== this.authStore.currentUser?.id)
        .slice(0, 3);
    }
  },
  created() {
    this.userStore.loadUsers();
    this.postsStore.loadPosts();
  },
  methods: {
    handleComment({ postId, text }) {
      this.postsStore.addComment(postId, text);
    }
  }
};
</script>

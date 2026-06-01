<template>
  <div class="mx-auto max-w-5xl space-y-6">
    <div class="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
      <h1 class="text-3xl font-semibold text-slate-900">Explore</h1>
      <p class="mt-2 text-sm text-slate-500">
        Search users and posts from one place.
      </p>

      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search users, posts, or usernames"
        class="mt-5 w-full rounded-2xl border border-slate-200 px-4 py-3 text-slate-700 outline-none transition focus:border-sky-400"
      />
    </div>

    <div class="grid gap-6 lg:grid-cols-2">
      <section class="space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="text-xl font-semibold text-slate-900">Users</h2>
          <p class="text-sm text-slate-500">{{ matchedUsers.length }} results</p>
        </div>

        <UserCard
          v-for="user in matchedUsers"
          :key="user.id"
          :user="user"
          :is-following="isFollowing(user.id)"
          :show-follow-button="user.id !== authStore.currentUser?.id"
          @toggle-follow="toggleFollow"
        />
      </section>

      <section class="space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="text-xl font-semibold text-slate-900">Posts</h2>
          <p class="text-sm text-slate-500">{{ matchedPosts.length }} results</p>
        </div>

        <PostCard
          v-for="post in matchedPosts"
          :key="post.id"
          :post="post"
          :current-user-id="authStore.currentUser?.id"
          @like-post="postsStore.likePost"
          @share-post="postsStore.sharePost"
          @comment-post="handleComment"
          @delete-post="postsStore.deletePost"
        />
      </section>
    </div>
  </div>
</template>

<script>
import { useAuthStore } from "@/stores/auth";
import { usePostsStore } from "@/stores/posts";
import { useUserStore } from "@/stores/user";
import PostCard from "@/components/PostCard.vue";
import UserCard from "@/components/UserCard.vue";

export default {
  name: "ExploreView",
  components: {
    PostCard,
    UserCard
  },
  setup() {
    const authStore = useAuthStore();
    const postsStore = usePostsStore();
    const userStore = useUserStore();
    return { authStore, postsStore, userStore };
  },
  data() {
    return {
      searchQuery: ""
    };
  },
  created() {
    this.userStore.loadUsers();
    this.postsStore.loadPosts();
  },
  computed: {
    matchedUsers() {
      return this.userStore.searchUsers(this.searchQuery);
    },
    matchedPosts() {
      return this.postsStore.searchPosts(this.searchQuery);
    }
  },
  methods: {
    isFollowing(userId) {
      return this.authStore.currentUser?.following?.includes(userId) || false;
    },
    toggleFollow(userId) {
      if (this.isFollowing(userId)) {
        this.userStore.unfollowUser(userId);
      } else {
        this.userStore.followUser(userId);
      }
    },
    handleComment({ postId, text }) {
      this.postsStore.addComment(postId, text);
    }
  }
};
</script>

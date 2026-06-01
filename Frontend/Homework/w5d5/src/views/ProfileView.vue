<template>
  <div v-if="profileUser" class="mx-auto max-w-4xl space-y-6">
    <section class="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
      <div class="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div class="flex items-center gap-5">
          <div class="flex h-24 w-24 items-center justify-center rounded-full bg-sky-100 text-4xl font-semibold text-sky-700">
            {{ profileUser.avatar }}
          </div>
          <div>
            <h1 class="text-3xl font-semibold text-slate-900">{{ profileUser.name }}</h1>
            <p class="mt-1 text-base text-slate-500">@{{ profileUser.username }}</p>
            <p class="mt-3 max-w-xl text-sm leading-6 text-slate-600">
              {{ profileUser.bio }}
            </p>
            <p class="mt-3 text-sm text-slate-400">
              Joined {{ formatDate(profileUser.joinDate) }}
            </p>
          </div>
        </div>

        <div class="flex flex-col gap-3">
          <button
            v-if="!isCurrentUser"
            @click="toggleFollow"
            class="rounded-full px-5 py-3 text-sm font-semibold text-white transition"
            :class="isFollowing ? 'bg-rose-600 hover:bg-rose-700' : 'bg-slate-900 hover:bg-slate-700'"
          >
            {{ isFollowing ? "Following" : "Follow" }}
          </button>
          <RouterLink
            v-else
            to="/social-hub/create-new-post"
            class="rounded-full border border-slate-200 px-5 py-3 text-center text-sm font-semibold text-slate-700 transition hover:border-slate-300"
          >
            New Post
          </RouterLink>
        </div>
      </div>

      <div class="mt-8 grid gap-4 sm:grid-cols-3">
        <div class="rounded-2xl bg-slate-100 px-4 py-4">
          <p class="text-sm text-slate-500">Posts</p>
          <p class="mt-2 text-2xl font-semibold text-slate-900">{{ userPosts.length }}</p>
        </div>
        <div class="rounded-2xl bg-slate-100 px-4 py-4">
          <p class="text-sm text-slate-500">Followers</p>
          <p class="mt-2 text-2xl font-semibold text-slate-900">{{ profileUser.followers.length }}</p>
        </div>
        <div class="rounded-2xl bg-slate-100 px-4 py-4">
          <p class="text-sm text-slate-500">Following</p>
          <p class="mt-2 text-2xl font-semibold text-slate-900">{{ profileUser.following.length }}</p>
        </div>
      </div>
    </section>

    <section class="space-y-5">
      <div class="flex items-center justify-between">
        <h2 class="text-xl font-semibold text-slate-900">Recent Posts</h2>
        <p class="text-sm text-slate-500">
          {{ isCurrentUser ? "Your latest updates" : `${profileUser.name}'s latest updates` }}
        </p>
      </div>

      <PostCard
        v-for="post in userPosts"
        :key="post.id"
        :post="post"
        :current-user-id="authStore.currentUser?.id"
        @like-post="postsStore.likePost"
        @share-post="postsStore.sharePost"
        @comment-post="handleComment"
        @delete-post="postsStore.deletePost"
      />

      <div
        v-if="!userPosts.length"
        class="rounded-[28px] border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500"
      >
        No posts yet.
      </div>
    </section>
  </div>

  <div v-else class="rounded-[28px] border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
    User not found.
  </div>
</template>

<script>
import { useAuthStore } from "@/stores/auth";
import { useUserStore } from "@/stores/user";
import { usePostsStore } from "@/stores/posts";
import PostCard from "@/components/PostCard.vue";

export default {
  name: "ProfileView",
  components: {
    PostCard
  },
  setup() {
    const authStore = useAuthStore();
    const userStore = useUserStore();
    const postsStore = usePostsStore();
    return { authStore, userStore, postsStore };
  },
  created() {
    this.userStore.loadUsers();
    this.postsStore.loadPosts();
  },
  computed: {
    profileUser() {
      const username = this.$route.params.username;

      if (username) {
        return this.userStore.getUserByUsername(username);
      }

      return this.authStore.currentUser;
    },
    isCurrentUser() {
      return this.profileUser?.id === this.authStore.currentUser?.id;
    },
    isFollowing() {
      return (
        this.authStore.currentUser?.following?.includes(this.profileUser?.id) || false
      );
    },
    userPosts() {
      if (!this.profileUser) {
        return [];
      }

      return this.postsStore.getUserPosts(this.profileUser.id);
    }
  },
  methods: {
    toggleFollow() {
      if (this.isFollowing) {
        this.userStore.unfollowUser(this.profileUser.id);
      } else {
        this.userStore.followUser(this.profileUser.id);
      }
    },
    handleComment({ postId, text }) {
      this.postsStore.addComment(postId, text);
    },
    formatDate(value) {
      return new Intl.DateTimeFormat("en-US", {
        month: "short",
        year: "numeric"
      }).format(new Date(value));
    }
  }
};
</script>

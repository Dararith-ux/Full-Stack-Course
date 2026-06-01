<template>
  <div class="mx-auto max-w-3xl space-y-6">
    <div class="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
      <RouterLink
        to="/social-hub/feed"
        class="text-sm font-medium text-sky-700 transition hover:text-sky-800"
      >
        ← Back to feed
      </RouterLink>
    </div>

    <PostCard
      v-if="post"
      :post="post"
      :current-user-id="authStore.currentUser?.id"
      :show-comments="true"
      @like-post="postsStore.likePost"
      @share-post="postsStore.sharePost"
      @comment-post="handleComment"
      @delete-post="handleDelete"
    />

    <div
      v-else
      class="rounded-[28px] border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500"
    >
      Post not found.
    </div>
  </div>
</template>

<script>
import { useAuthStore } from "@/stores/auth";
import { usePostsStore } from "@/stores/posts";
import PostCard from "@/components/PostCard.vue";

export default {
  name: "PostDetailView",
  components: {
    PostCard
  },
  setup() {
    const authStore = useAuthStore();
    const postsStore = usePostsStore();
    return { authStore, postsStore };
  },
  created() {
    this.postsStore.loadPosts();
  },
  computed: {
    post() {
      return this.postsStore.getPostById(this.$route.params.id);
    }
  },
  methods: {
    handleComment({ postId, text }) {
      this.postsStore.addComment(postId, text);
    },
    async handleDelete(postId) {
      await this.postsStore.deletePost(postId);
      this.$router.push("/social-hub/feed");
    }
  }
};
</script>

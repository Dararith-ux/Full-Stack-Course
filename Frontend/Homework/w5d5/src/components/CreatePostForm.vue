<template>
  <div class="mx-auto max-w-2xl rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
    <h2 class="mb-2 text-2xl font-semibold text-slate-900">Create New Post</h2>
    <p class="mb-6 text-sm text-slate-500">
      Add a title, a short update, and an emoji placeholder for the image slot.
    </p>

    <form @submit.prevent="handleSubmit">
      <div class="mb-4">
        <label class="mb-1 block text-sm font-medium text-slate-700">Title</label>
        <input
          v-model="postData.title"
          type="text"
          placeholder="Enter post title..."
          class="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-300"
        />
      </div>

      <div class="mb-4">
        <label class="mb-1 block text-sm font-medium text-slate-700">Content</label>
        <textarea
          v-model="postData.content"
          rows="5"
          placeholder="What's on your mind?"
          class="w-full resize-none rounded-2xl border border-slate-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-300"
        ></textarea>
      </div>

      <div class="mb-6">
        <label class="mb-1 block text-sm font-medium text-slate-700">Emoji Image Placeholder</label>
        <input
          v-model="postData.image"
          type="text"
          maxlength="2"
          placeholder="🚀"
          class="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-300"
        />
      </div>

      <p v-if="errorMessage" class="mb-4 text-sm text-rose-600">
        {{ errorMessage }}
      </p>

      <div class="flex gap-3">
        <button
          type="button"
          @click="$router.push('/social-hub/feed')"
          class="w-full rounded-full border border-slate-200 py-3 font-medium text-slate-700 transition hover:border-slate-300"
        >
          Cancel
        </button>
        <button
          type="submit"
          class="w-full rounded-full bg-slate-900 py-3 font-medium text-white transition hover:bg-slate-700 disabled:bg-slate-400"
          :disabled="postsStore.isLoading"
        >
          {{ postsStore.isLoading ? "Publishing..." : "Publish Post" }}
        </button>
      </div>
    </form>
  </div>
</template>

<script>
import { usePostsStore } from "../stores/posts";
import { useAuthStore } from "../stores/auth";

export default {
  name: "CreatePostForm",
  setup() {
    const postsStore = usePostsStore();
    const authStore = useAuthStore();
    return { postsStore, authStore };
  },
  data() {
    return {
      postData: {
        title: "",
        content: "",
        image: "📝"
      },
      errorMessage: ""
    };
  },
  methods: {
    async handleSubmit() {
      if (!this.postData.title.trim() || !this.postData.content.trim()) {
        this.errorMessage = "Enter both a title and content.";
        return;
      }

      this.errorMessage = "";
      await this.postsStore.createPost(this.postData);
      this.$router.push("/social-hub/feed");
    }
  }
};
</script>

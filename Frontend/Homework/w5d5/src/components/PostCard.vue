<template>
  <article class="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
    <div class="flex items-start justify-between gap-4">
      <RouterLink
        :to="`/social-hub/users/${post.authorUsername}`"
        class="flex items-center gap-3"
      >
        <div
          class="flex h-12 w-12 items-center justify-center rounded-full bg-sky-100 text-lg font-semibold text-sky-700"
        >
          {{ post.authorAvatar }}
        </div>
        <div>
          <h3 class="font-semibold text-slate-900">{{ post.authorName }}</h3>
          <p class="text-sm text-slate-500">@{{ post.authorUsername }}</p>
        </div>
      </RouterLink>

      <button
        v-if="isOwner"
        @click="$emit('delete-post', post.id)"
        class="text-sm font-medium text-rose-600 transition hover:text-rose-700"
      >
        Delete
      </button>
    </div>

    <div
      class="mt-4 flex h-32 items-center justify-center rounded-[24px] bg-slate-100 text-5xl"
    >
      {{ post.image || "📝" }}
    </div>

    <div class="mt-4">
      <RouterLink
        :to="`/social-hub/posts/${post.id}`"
        class="block text-xl font-semibold text-slate-900 transition hover:text-sky-700"
      >
        {{ post.title }}
      </RouterLink>
      <p class="mt-2 text-sm leading-6 text-slate-600">{{ post.content }}</p>
    </div>

    <div class="mt-5 flex flex-wrap items-center gap-3 text-sm text-slate-500">
      <button
        @click="$emit('like-post', post.id)"
        class="rounded-full border border-slate-200 px-3 py-1.5 transition hover:border-slate-300 hover:text-slate-900"
      >
        👍 {{ post.likes }}
      </button>
      <button
        @click="$emit('share-post', post.id)"
        class="rounded-full border border-slate-200 px-3 py-1.5 transition hover:border-slate-300 hover:text-slate-900"
      >
        🔁 {{ post.shares }}
      </button>
      <RouterLink
        :to="`/social-hub/posts/${post.id}`"
        class="rounded-full border border-slate-200 px-3 py-1.5 transition hover:border-slate-300 hover:text-slate-900"
      >
        💬 {{ post.comments.length }}
      </RouterLink>
      <span>{{ formatTime(post.createdAt) }}</span>
    </div>

    <div v-if="showComments" class="mt-5 space-y-4 border-t border-slate-200 pt-4">
      <CommentSection :comments="post.comments" />

      <form class="flex gap-2" @submit.prevent="submitComment">
        <input
          v-model="commentText"
          type="text"
          placeholder="Add a comment"
          class="flex-1 rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-700 outline-none transition focus:border-sky-400"
        />
        <button
          type="submit"
          class="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
        >
          Post
        </button>
      </form>
    </div>
  </article>
</template>

<script>
import CommentSection from "./CommentSection.vue";

export default {
  name: "PostCard",
  components: {
    CommentSection
  },
  emits: ["like-post", "share-post", "comment-post", "delete-post"],
  props: {
    post: {
      type: Object,
      required: true
    },
    currentUserId: {
      type: Number,
      default: null
    },
    showComments: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      commentText: ""
    };
  },
  computed: {
    isOwner() {
      return this.currentUserId === this.post.authorId;
    }
  },
  methods: {
    submitComment() {
      if (!this.commentText.trim()) {
        return;
      }

      this.$emit("comment-post", {
        postId: this.post.id,
        text: this.commentText
      });
      this.commentText = "";
    },
    formatTime(value) {
      return new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit"
      }).format(new Date(value));
    }
  }
};
</script>

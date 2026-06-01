<template>
  <div class="space-y-3">
    <p v-if="!comments.length" class="text-sm text-slate-500">
      No comments yet.
    </p>

    <div
      v-for="comment in comments"
      :key="comment.id"
      class="rounded-2xl bg-slate-100 px-3 py-2"
    >
      <p class="text-sm text-slate-800">
        <span class="font-semibold">{{ comment.authorName }}</span>
        <span class="text-slate-500">@{{ comment.authorUsername }}</span>
      </p>
      <p class="text-sm text-slate-700">{{ comment.text }}</p>
    </div>
  </div>
</template>

<script>
export default {
  name: "CommentSection",
  props: {
    comments: {
      type: Array,
      default: () => []
    }
  }
};
</script>

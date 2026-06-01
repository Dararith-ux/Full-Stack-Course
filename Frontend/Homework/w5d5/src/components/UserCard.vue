<template>
  <div
    class="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
  >
    <div class="flex items-start justify-between gap-4">
      <RouterLink
        :to="`/social-hub/users/${user.username}`"
        class="flex items-center gap-4"
      >
        <div
          class="flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-xl font-semibold text-amber-700"
        >
          {{ user.avatar }}
        </div>
        <div>
          <h3 class="font-semibold text-slate-900">{{ user.name }}</h3>
          <p class="text-sm text-slate-500">@{{ user.username }}</p>
        </div>
      </RouterLink>

      <button
        v-if="showFollowButton"
        @click="$emit('toggle-follow', user.id)"
        class="rounded-full px-4 py-2 text-sm font-semibold text-white transition"
        :class="isFollowing ? 'bg-rose-600 hover:bg-rose-700' : 'bg-slate-900 hover:bg-slate-700'"
      >
        {{ isFollowing ? "Unfollow" : "Follow" }}
      </button>
    </div>

    <p class="mt-4 text-sm leading-6 text-slate-600">{{ user.bio }}</p>

    <div class="mt-4 flex gap-4 text-sm text-slate-500">
      <span>{{ user.followers.length }} followers</span>
      <span>{{ user.following.length }} following</span>
    </div>
  </div>
</template>

<script>
export default {
  name: "UserCard",
  emits: ["toggle-follow"],
  props: {
    user: {
      type: Object,
      required: true
    },
    isFollowing: {
      type: Boolean,
      default: false
    },
    showFollowButton: {
      type: Boolean,
      default: true
    }
  }
};
</script>

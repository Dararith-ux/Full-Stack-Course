<template>
  <RouterLink
    to="/social-hub/notifications"
    class="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-lg text-slate-700 transition hover:border-slate-300 hover:text-slate-900"
  >
    🔔
    <span
      v-if="count"
      class="absolute -right-1 -top-1 inline-flex min-h-5 min-w-5 items-center justify-center rounded-full bg-rose-600 px-1 text-[11px] font-bold text-white"
    >
      {{ count }}
    </span>
  </RouterLink>
</template>

<script>
export default {
  name: "NotificationBell",
  props: {
    count: {
      type: Number,
      default: 0
    }
  }
};
</script>

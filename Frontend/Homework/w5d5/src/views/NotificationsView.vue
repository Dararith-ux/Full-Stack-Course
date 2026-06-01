<template>
  <div class="mx-auto max-w-4xl space-y-6">
    <div class="flex flex-col gap-4 rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between">
      <div>
        <h1 class="text-3xl font-semibold text-slate-900">Notifications</h1>
        <p class="mt-2 text-sm text-slate-500">
          Recent likes, shares, comments, and system updates.
        </p>
      </div>

      <button
        @click="notificationsStore.markAllAsRead"
        class="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300"
      >
        Mark All Read
      </button>
    </div>

    <div v-if="notificationsStore.notifications.length" class="space-y-4">
      <article
        v-for="notification in notificationsStore.notifications"
        :key="notification.id"
        class="rounded-[24px] border p-5 shadow-sm transition"
        :class="notification.read ? 'border-slate-200 bg-white' : 'border-sky-200 bg-sky-50'"
      >
        <div class="flex items-start justify-between gap-4">
          <div>
            <p class="font-medium text-slate-900">{{ notification.message }}</p>
            <p class="mt-2 text-sm text-slate-500">{{ formatTime(notification.createdAt) }}</p>
          </div>

          <div class="flex gap-2">
            <RouterLink
              v-if="notification.postId"
              :to="`/social-hub/posts/${notification.postId}`"
              class="rounded-full border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:border-slate-300"
            >
              Open Post
            </RouterLink>
            <button
              v-if="!notification.read"
              @click="notificationsStore.markAsRead(notification.id)"
              class="rounded-full bg-slate-900 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-slate-700"
            >
              Read
            </button>
          </div>
        </div>
      </article>
    </div>

    <div
      v-else
      class="rounded-[28px] border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500"
    >
      You have no notifications yet.
    </div>
  </div>
</template>

<script>
import { useNotificationsStore } from "@/stores/notifications";

export default {
  name: "NotificationsView",
  setup() {
    const notificationsStore = useNotificationsStore();
    return { notificationsStore };
  },
  created() {
    this.notificationsStore.loadNotifications();
  },
  methods: {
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

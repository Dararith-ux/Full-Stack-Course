<template>
    <div class="min-h-screen​​ flex transition" :class="themeShellClass">
        <aside class="hidden w-72 flex-col border-r border-slate-200/80 bg-white/85 p-6 backdrop-blur md:flex">
            <div>
                <p class="text-sm font-semibold uppercase tracking-[0.24em] text-sky-700">
                    SocialHub
                </p>
                <h1 class="mt-3 text-3xl font-semibold text-slate-900">
                    Week 5 Capstone
                </h1>
            </div>

            <nav class="mt-8 flex-1 space-y-2">
                <RouterLink
                    v-for="item in nav"
                    :key="item.route"
                    :to="item.route"
                    class="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                    active-class="bg-slate-900 text-white hover:bg-slate-900 hover:text-white"
                >
                    <span class="flex items-center gap-3">
                        <span class="text-lg">{{ item.icon }}</span>
                        {{ item.name }}
                    </span>
                    <span
                        v-if="item.name === 'Notifications' && notificationsStore.unreadCount"
                        class="rounded-full bg-rose-600 px-2 py-0.5 text-xs font-bold text-white"
                    >
                        {{ notificationsStore.unreadCount }}
                    </span>
                </RouterLink>
            </nav>

            <div class="rounded-[28px] bg-slate-900 p-5 text-white">
                <p class="text-sm text-slate-300">Signed in as</p>
                <p class="mt-2 text-xl font-semibold">{{ authStore.currentUser?.name }}</p>
                <p class="text-sm text-slate-400">@{{ authStore.currentUser?.username }}</p>
            </div>
        </aside>

        <main class="flex-1">
            <header class="sticky top-0 z-10 border-b border-slate-200/80 bg-white/85 px-5 py-4 backdrop-blur md:px-8">
                <div class="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <p class="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
                            {{ currentRoute.meta?.title || "Dashboard" }}
                        </p>
                        <h2 class="mt-1 text-2xl font-semibold text-slate-900">
                            {{ currentHeading }}
                        </h2>
                    </div>

                    <div class="flex flex-wrap items-center gap-3">
                        <NotificationBell :count="notificationsStore.unreadCount" />

                        <button
                            @click="uiStore.toggleTheme"
                            class="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300"
                        >
                            {{ uiStore.theme === "light" ? "Dark Mode" : "Light Mode" }}
                        </button>

                        <button
                            v-if="primaryAction"
                            @click="primaryAction.handler"
                            class="rounded-full px-4 py-2 text-sm font-semibold text-white transition"
                            :class="primaryAction.tone"
                        >
                            {{ primaryAction.label }}
                        </button>
                    </div>
                </div>
            </header>

            <section class="p-5 md:p-8">
                <router-view />
            </section>
        </main>
    </div>
</template>

<script>
import { useAuthStore } from "@/stores/auth";
import { useNotificationsStore } from "@/stores/notifications";
import { useUiStore } from "@/stores/ui";
import NotificationBell from "@/components/NotificationBell.vue";

export default {
    name: "DashboardLayout",
    components: {
        NotificationBell
    },
    setup() {
        const authStore = useAuthStore();
        const notificationsStore = useNotificationsStore();
        const uiStore = useUiStore();
        return { authStore, notificationsStore, uiStore };
    },
    created() {
        this.notificationsStore.loadNotifications();
        this.uiStore.hydrateTheme();
    },
    data() {
        return {
            nav: [
                { name: "Feed", icon: "📰", route: "/social-hub/feed" },
                { name: "Explore", icon: "🔎", route: "/social-hub/explore" },
                { name: "Connections", icon: "👥", route: "/social-hub/connections" },
                { name: "Notifications", icon: "🔔", route: "/social-hub/notifications" },
                { name: "Profile", icon: "👤", route: "/social-hub/profile" }
            ]
        };
    },
    computed: {
        currentRoute() {
            return this.$route;
        },
        currentHeading() {
            return this.$route.meta?.heading || this.$route.name || "Dashboard";
        },
        themeShellClass() {
            return this.uiStore.theme === "light"
                ? "bg-[linear-gradient(180deg,#f8fafc_0%,#eef6ff_100%)]"
                : "bg-[linear-gradient(180deg,#0f172a_0%,#111827_100%)]";
        },
        primaryAction() {
            if (this.$route.name === "FeedHome") {
                return {
                    label: "Create Post",
                    handler: this.goToCreatePost,
                    tone: "bg-slate-900 hover:bg-slate-700"
                };
            }

            if (this.$route.name === "Notifications") {
                return {
                    label: "Mark All Read",
                    handler: this.notificationsStore.markAllAsRead,
                    tone: "bg-slate-900 hover:bg-slate-700"
                };
            }

            return {
                label: "Logout",
                handler: this.handleLogout,
                tone: "bg-rose-600 hover:bg-rose-700"
            };
        }
    },
    methods: {
        handleLogout() {
            this.authStore.logout();
            this.$router.push("/login");
        },
        goToCreatePost() {
            this.$router.push("/social-hub/create-new-post");
        }
    }
};
</script>

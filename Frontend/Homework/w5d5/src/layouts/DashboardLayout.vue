<template>
    <div class="min-h-screen bg-gray-100 flex">
        <!-- Sidebar -->
        <aside class="w-64 bg-white shadow-lg hidden md:flex flex-col">
            <!-- Logo -->
            <div class="px-6 py-5 border-b">
                <h1 class="text-2xl font-bold text-blue-600">
                    🌐 SocialHub
                </h1>
            </div>
            <nav class="flex-1 px-4 py-6 space-y-2">
                <RouterLink v-for="n in nav" :key="n.route" :to="n.route"
                    class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-medium"
                    active-class="bg-blue-100 text-blue-600">
                    <span class="text-lg">{{ n.icon }}</span>
                    {{ n.name }}
                </RouterLink>
            </nav>
        </aside>

        <!-- Main View -->
        <main class="flex-1 min-h-screen">
            <!-- Top Bar -->
            <header class="bg-white shadow-sm px-6 py-4 flex items-center justify-between">
                <h2 class="text-xl font-semibold text-gray-800">
                    {{ currentRoute }}
                </h2>

                <button class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700" :class="currentRoute === 'Profile' ? 'bg-red-600 hover:bg-red-700' : ''" @click="handleLogout">
                    {{ nav.find(n => n.name === currentRoute)?.btn || "Action" }}
                </button>
            </header>

            <!-- Router View Content -->
            <section class="p-6">
                <router-view />
            </section>
        </main>
    </div>
</template>

<script>
import { useAuthStore } from "@/stores/auth";

export default {
    name: "DashboardLayout",
    setup() {
        const authStore = useAuthStore();
        return { authStore };
    },
    data() {
        return {
            nav: [
                { name: "Feed", icon: "📰", route: "/social-hub/feed", btn: "+ Create Post" },
                { name: "Connections", icon: "👥", route: "/social-hub/connections", btn: "+ Add Connection" },
                { name: "Notifications", icon: "🔔", route: "/social-hub/notifications", btn: "Show All Notifications" },
                { name: "Profile", icon: "👤", route: "/social-hub/profile", btn: "Logout" },
            ]
        }
    },
    computed: {
        currentRoute() {
            for (let n of this.nav) {
                if (n.route === this.$route.path) {
                    return n.name;
                }
            }
            return "Feed";
        },
        handleLogout() {
            if (this.currentRoute === "Profile") {
                this.authStore.logout();
                this.$router.push("/login");
            }
        }
    }
}
</script>
import { defineStore } from "pinia";
import { useUserStore } from "./user";
import { usePostsStore } from "./posts";
import { useNotificationsStore } from "./notifications";

const AUTH_STORAGE_KEY = "social-auth";

function loadSavedAuth() {
    const savedAuth = localStorage.getItem(AUTH_STORAGE_KEY);

    if (!savedAuth) {
        return {
            currentUser: null,
            token: null
        };
    }

    try {
        return JSON.parse(savedAuth);
    } catch {
        localStorage.removeItem(AUTH_STORAGE_KEY);
        return {
            currentUser: null,
            token: null
        };
    }
}

export const useAuthStore = defineStore("auth", {
    state: () => ({
        ...loadSavedAuth(),
        isLoading: false
    }),
    actions: {
        persistAuth() {
            localStorage.setItem(
                AUTH_STORAGE_KEY,
                JSON.stringify({
                    currentUser: this.currentUser,
                    token: this.token
                })
            );
        },
        async register(userData) {
            this.isLoading = true;
            await new Promise((resolve) => setTimeout(resolve, 700));

            const userStore = useUserStore();
            userStore.loadUsers();

            const username = userData.username
                ? userData.username.toLowerCase()
                : userData.email.split("@")[0].toLowerCase();

            const existingUser = userStore.users.find(
                (user) =>
                    user.username.toLowerCase() === username ||
                    user.email.toLowerCase() === userData.email.toLowerCase()
            );

            if (existingUser) {
                this.isLoading = false;
                throw new Error("A user with that username or email already exists.");
            }

            const user = {
                id: Date.now(),
                name: userData.name.trim(),
                username,
                email: userData.email.trim(),
                avatar: userData.name.trim().charAt(0).toUpperCase(),
                bio: "New to SocialHub and ready to connect.",
                joinDate: new Date().toISOString(),
                followers: [],
                following: []
            };

            this.currentUser = user;
            this.token = `token-${Date.now()}`;
            this.persistAuth();
            userStore.addUser(user);

            const notificationsStore = useNotificationsStore();
            notificationsStore.add(`Welcome to SocialHub, ${user.name}!`, "success");

            this.isLoading = false;
            return user;
        },
        async login(loginInput) {
            this.isLoading = true;
            await new Promise((resolve) => setTimeout(resolve, 700));

            const userStore = useUserStore();
            const users = userStore.loadUsers();
            const normalizedLogin = loginInput.trim().toLowerCase();

            const user = users.find(
                (candidate) =>
                    candidate.username.toLowerCase() === normalizedLogin ||
                    candidate.email.toLowerCase() === normalizedLogin
            );

            if (!user) {
                this.isLoading = false;
                throw new Error("Invalid credentials");
            }

            this.currentUser = user;
            this.token = `token-${Date.now()}`;
            this.persistAuth();

            const postsStore = usePostsStore();
            const notificationsStore = useNotificationsStore();
            postsStore.loadPosts();
            notificationsStore.loadNotifications();

            this.isLoading = false;
            return user;
        },
        logout() {
            this.currentUser = null;
            this.token = null;
            localStorage.removeItem(AUTH_STORAGE_KEY);
        },
        updateProfile(updates) {
            if (!this.currentUser) {
                return;
            }

            const userStore = useUserStore();
            this.currentUser = {
                ...this.currentUser,
                ...updates
            };
            this.persistAuth();
            userStore.updateUser(this.currentUser.id, updates);
        }
    },
    getters: {
        isLoggedIn: (state) => !!state.currentUser && !!state.token,
        username: (state) => state.currentUser?.username || "",
        userAvatar: (state) => state.currentUser?.avatar || "👤"
    }
});

import { defineStore } from "pinia";
import { useUserStore } from "./user";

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

            await new Promise((resolve) => setTimeout(resolve, 1000));

            const user = {
                id: Date.now(),
                name: userData.name,
                username: userData.username
                    ? userData.username.toLowerCase()
                    : userData.email.split("@")[0],
                email: userData.email,
                avatar: userData.name.charAt(0).toUpperCase(),
                bio: "",
                joinDate: new Date().toISOString(),
                followers: [],
                following: []
            };

            this.currentUser = user;
            this.token = 'token-' + Date.now();
            this.persistAuth();
            this.isLoading = false;

            const userStore = useUserStore();
            userStore.addUser(this.currentUser);
            return this.currentUser;
        },
        async login(loginInput) {
            this.isLoading = true;

            await new Promise((resolve) => setTimeout(resolve, 1000));

            const userStore = useUserStore();

            const users = userStore.loadUsers();

            const user = users.find((u) => {
                return (
                    u.username.toLowerCase() === loginInput.toLowerCase() ||
                    u.email?.toLowerCase() === loginInput.toLowerCase()
                );
            });

            if (user) {
                this.currentUser = user;
                this.token = "token-" + Date.now();
                this.persistAuth();
                this.isLoading = false;
                return this.currentUser;
            } else {
                this.isLoading = false;
                throw new Error("Invalid credentials");
            }
        },
        logout() {
            this.currentUser = null;
            this.token = null;
            localStorage.removeItem(AUTH_STORAGE_KEY);
        }
    },
    getters: {
        isLoggedIn: (state) => !!state.currentUser && !!state.token,
        username: (state) => state?.currentUser.name || '',
        userAvatar: (state) => state?.currentUser.avatar || '👤',
    },
});

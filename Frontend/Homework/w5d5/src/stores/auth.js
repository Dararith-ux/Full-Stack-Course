import { defineStore } from "pinia";
import { P } from "vue-router/dist/useApi-D6ckOsFy";
import { useUserStore } from "./user";
export const useAuthStore = defineStore("auth", {
    state: () => ({
        currentUser: null,
        token: null,
        isLoading: false
    }),
    actions: {
        async register(userData){
            this.loading = true;

            await new Promise((resolve) => setTimeout(resolve, 1000));

            const user = {
                id: Date.now(),
                name: userData.name,
                username: userData.username.toLowerCase(),
                avatar: userData.name.charAt(0).toUpperCase(),
                bio: '',
                joinDate: new Date().toISOString(),
                followers: [],
                following: [],
            }

            this.currentUser = user;
            this.token = 'token-' + Date.now();
            this.isLoading=false;

            const userStore = useUserStore();
            userStore.addUser(this.currentUser);
            return this.currentUser;
        },
        async login(credentials) {
            this.isLoading = true;
            
            await new Promise((resolve) => setTimeout(resolve, 1000));

            const userStore = useUserStore();
            const user = userStore.users.find((u) => u.email === credentials.email || u.username === credentials.username);
            if (user) {
                this.currentUser = user;
                this.token = 'token-' + Date.now();
                this.isLoading=false;
                return this.currentUser;
            }else{
                // to be implement notification
                this.isLoading=false;
                throw new Error("Invalid credentials");
            }
        },
        logout(){
            this.currentUser = null;
            this.token = null;
        }
    },
    getters: {
        isLoggedIn: (state) => !!state.currentUser,
        username: (state) =>state?.currentUser.name || '',
        userAvatar: (state) => state?.currentUser.avatar || '👤',
    },
});
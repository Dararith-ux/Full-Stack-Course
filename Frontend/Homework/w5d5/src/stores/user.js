import { defineStore } from "pinia";
import { useAuthStore } from "./auth";

const USERS_STORAGE_KEY = "social-users";

function loadSavedUsers() {
    const savedUsers = localStorage.getItem(USERS_STORAGE_KEY);

    if (!savedUsers) {
        return [];
    }

    try {
        return JSON.parse(savedUsers);
    } catch {
        localStorage.removeItem(USERS_STORAGE_KEY);
        return [];
    }
}

export const useUserStore = defineStore("user", {
    state: () => ({
        users: loadSavedUsers()
    }),
    actions: {
        addUser(user) {
            this.loadUsers();
            if(!this.users.find(u => u.id === user.id)) {
                this.users.push(user);
                this.saveUsers()
            }
        },
        updateUser(userId, tobeUpdated){
            this.loadUsers();
            const user = this.getUserbyId(userId);
            if(user){
                Object.assign(user, tobeUpdated);
                this.saveUsers();
            }
        },
        followUser(userId){
            const authStore = useAuthStore();
            const currentUser = authStore.currentUser;
            if(!currentUser) return;

            const userToFollow = this.getUserbyId(userId);
            if(!currentUser.following) currentUser.following = [];
            if(!userToFollow.followers) userToFollow.followers = [];

            if(!currentUser.following.includes(userId)){
                currentUser.following.push(userId)
                userToFollow.followers.push(currentUser.id);

                authStore.currentUser = {...currentUser};
                this.updateUser(userId, { followers: userToFollow.followers });
            }
        },
        unfollowUser(userId){
            const authStore = useAuthStore();
            const currentUser = authStore.currentUser;
            if(!currentUser) return;

            const userToUnfollow = this.getUserbyId(userId);
            if(currentUser.following){
                currentUser.following = currentUser.following.filter((id) => id !== userId )
                authStore.currentUser = {...currentUser}
            }

            if(userToUnfollow && userToUnfollow.followers){
                userToUnfollow.followers = userToUnfollow.followers.filter((id) => id !== currentUser.id)
                this.updateUser(userId, {followers: userToUnfollow.followers})
            }
        },
        saveUsers() {
            localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(this.users));
        },
        loadUsers(){
            this.users = loadSavedUsers();
            return this.users;
        }  
    },
    getters: {
        allUsers: (state) => state.users,
        searchResults: (state)=> {
            if(!state.searchQuery) {
                return state.users
            }
            const query = state.searchQuery.toLowerCase();

            return state.users.filter(user => user.name.toLowerCase().includes(query) || user.username.toLowerCase().includes(query));

        },
        getUserbyUsername: (state) => (username) => state.users.find(u => u.username === username),
        getUserbyId: (state) => (id) => state.users.find(u => u.id === id),
    
    },
});

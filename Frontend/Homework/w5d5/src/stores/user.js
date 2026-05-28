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
        syncCurrentUserAuth(userId) {
            const authStore = useAuthStore();

            if (authStore.currentUser?.id !== userId) {
                return;
            }

            const updatedCurrentUser = this.getUserbyId(userId);

            if (updatedCurrentUser) {
                authStore.currentUser = { ...updatedCurrentUser };
                authStore.persistAuth();
            }
        },
        addUser(user) {
            this.loadUsers();
            if (!this.users.find(u => u.id === user.id)) {
                this.users.push(user);
                this.saveUsers()
            }
        },
        updateUser(userId, tobeUpdated) {
            this.loadUsers();
            const user = this.getUserbyId(userId);
            if (user) {
                Object.assign(user, tobeUpdated);
                this.saveUsers();
                this.syncCurrentUserAuth(userId);
            }
        },
        followUser(userId) {
            this.loadUsers();
            const authStore = useAuthStore();
            const currentUserId = authStore.currentUser?.id;

            if (!currentUserId || currentUserId === userId) {
                return false;
            }

            const currentUser = this.getUserbyId(currentUserId);
            const userToFollow = this.getUserbyId(userId);

            if (!currentUser || !userToFollow) {
                return false;
            }

            const following = currentUser.following || [];
            const followers = userToFollow.followers || [];

            if (following.includes(userId)) {
                return false;
            }

            const updatedCurrentUser = {
                ...currentUser,
                following: [...following, userId]
            };

            const updatedUserToFollow = {
                ...userToFollow,
                followers: followers.includes(currentUserId)
                    ? followers
                    : [...followers, currentUserId]
            };

            this.users = this.users.map((user) => {
                if (user.id === updatedCurrentUser.id) {
                    return updatedCurrentUser;
                }

                if (user.id === updatedUserToFollow.id) {
                    return updatedUserToFollow;
                }

                return user;
            });

            this.saveUsers();
            authStore.currentUser = updatedCurrentUser;
            authStore.persistAuth();
            return true;
        },
        unfollowUser(userId) {
            this.loadUsers();
            const authStore = useAuthStore();
            const currentUserId = authStore.currentUser?.id;

            if (!currentUserId) {
                return false;
            }

            const currentUser = this.getUserbyId(currentUserId);
            const userToUnfollow = this.getUserbyId(userId);

            if (!currentUser || !userToUnfollow) {
                return false;
            }

            const following = currentUser.following || [];

            if (!following.includes(userId)) {
                return false;
            }

            const updatedCurrentUser = {
                ...currentUser,
                following: following.filter((id) => id !== userId)
            };

            const updatedUserToUnfollow = {
                ...userToUnfollow,
                followers: (userToUnfollow.followers || []).filter(
                    (id) => id !== currentUserId
                )
            };

            this.users = this.users.map((user) => {
                if (user.id === updatedCurrentUser.id) {
                    return updatedCurrentUser;
                }

                if (user.id === updatedUserToUnfollow.id) {
                    return updatedUserToUnfollow;
                }

                return user;
            });

            this.saveUsers();
            authStore.currentUser = updatedCurrentUser;
            authStore.persistAuth();
            return true;
        },
        saveUsers() {
            localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(this.users));
        },
        loadUsers() {
            this.users = loadSavedUsers();
            return this.users;
        }
    },
    getters: {
        allUsers: (state) => state.users,
        searchResults: (state) => {
            if (!state.searchQuery) {
                return state.users
            }
            const query = state.searchQuery.toLowerCase();

            return state.users.filter(user => user.name.toLowerCase().includes(query) || user.username.toLowerCase().includes(query));

        },
        getUserbyUsername: (state) => (username) => state.users.find(u => u.username === username),
        getUserbyId: (state) => (id) => state.users.find(u => u.id === id),

    },
});

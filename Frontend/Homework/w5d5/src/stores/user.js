import { defineStore } from "pinia";
import { useAuthStore } from "./auth";
import { useNotificationsStore } from "./notifications";

const USERS_STORAGE_KEY = "social-users";

function getDefaultUsers() {
    return [
        {
            id: 1,
            name: "Demo User",
            username: "demo",
            email: "demo@socialhub.app",
            avatar: "D",
            bio: "Building with Vue and sharing progress daily.",
            joinDate: "2026-01-08T00:00:00.000Z",
            followers: [2, 3],
            following: [2]
        },
        {
            id: 2,
            name: "Jane Smith",
            username: "jane",
            email: "jane@socialhub.app",
            avatar: "J",
            bio: "Designer, photographer, and UI detail obsessive.",
            joinDate: "2026-01-11T00:00:00.000Z",
            followers: [1],
            following: [1, 3]
        },
        {
            id: 3,
            name: "John Doe",
            username: "johndoe",
            email: "john@socialhub.app",
            avatar: "J",
            bio: "Frontend developer shipping side projects every weekend.",
            joinDate: "2026-01-16T00:00:00.000Z",
            followers: [2],
            following: [1]
        }
    ];
}

function loadSavedUsers() {
    const savedUsers = localStorage.getItem(USERS_STORAGE_KEY);

    if (!savedUsers) {
        return getDefaultUsers();
    }

    try {
        return JSON.parse(savedUsers);
    } catch {
        localStorage.removeItem(USERS_STORAGE_KEY);
        return getDefaultUsers();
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

            const updatedCurrentUser = this.getUserById(userId);
            if (updatedCurrentUser) {
                authStore.currentUser = { ...updatedCurrentUser };
                authStore.persistAuth();
            }
        },
        ensureSeedUsers() {
            if (!this.users.length) {
                this.users = getDefaultUsers();
                this.saveUsers();
            }
        },
        addUser(user) {
            this.loadUsers();
            if (!this.users.find((item) => item.id === user.id)) {
                this.users.push(user);
                this.saveUsers();
            }
        },
        updateUser(userId, toBeUpdated) {
            this.loadUsers();
            const user = this.getUserById(userId);
            if (!user) {
                return;
            }

            Object.assign(user, toBeUpdated);
            this.saveUsers();
            this.syncCurrentUserAuth(userId);
        },
        followUser(userId) {
            this.loadUsers();
            const authStore = useAuthStore();
            const notificationsStore = useNotificationsStore();
            const currentUserId = authStore.currentUser?.id;

            if (!currentUserId || currentUserId === userId) {
                return false;
            }

            const currentUser = this.getUserById(currentUserId);
            const userToFollow = this.getUserById(userId);

            if (!currentUser || !userToFollow) {
                return false;
            }

            if ((currentUser.following || []).includes(userId)) {
                return false;
            }

            const updatedCurrentUser = {
                ...currentUser,
                following: [...(currentUser.following || []), userId]
            };
            const updatedUserToFollow = {
                ...userToFollow,
                followers: [...new Set([...(userToFollow.followers || []), currentUserId])]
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

            notificationsStore.add(
                `${authStore.currentUser.name} followed you`,
                "follow",
                null,
                authStore.currentUser.id
            );
            return true;
        },
        unfollowUser(userId) {
            this.loadUsers();
            const authStore = useAuthStore();
            const currentUserId = authStore.currentUser?.id;

            if (!currentUserId) {
                return false;
            }

            const currentUser = this.getUserById(currentUserId);
            const userToUnfollow = this.getUserById(userId);

            if (!currentUser || !userToUnfollow) {
                return false;
            }

            if (!(currentUser.following || []).includes(userId)) {
                return false;
            }

            const updatedCurrentUser = {
                ...currentUser,
                following: (currentUser.following || []).filter((id) => id !== userId)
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
        searchUsers(query) {
            this.loadUsers();

            if (!query) {
                return this.users;
            }

            const loweredQuery = query.toLowerCase();
            return this.users.filter(
                (user) =>
                    user.name.toLowerCase().includes(loweredQuery) ||
                    user.username.toLowerCase().includes(loweredQuery) ||
                    user.bio.toLowerCase().includes(loweredQuery)
            );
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
        getUserByUsername: (state) => (username) =>
            state.users.find(
                (user) => user.username.toLowerCase() === username.toLowerCase()
            ),
        getUserById: (state) => (id) => state.users.find((user) => user.id === id)
    }
});

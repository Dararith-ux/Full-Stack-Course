import { defineStore } from "pinia";

export const useUserStore = defineStore("user", {
    state: () => ({
        users: []
    }),
    actions: {
        addUser(user) {
            if(!this.users.find(u => u.id === user.id)) {
                this.users.push(user);
                this.saveUsers()
            }
        }
    },
    getters: {
        saveUsers: () => {
            localStorage.setItem("social-users", JSON.stringify(this.users));
        },
    },
});


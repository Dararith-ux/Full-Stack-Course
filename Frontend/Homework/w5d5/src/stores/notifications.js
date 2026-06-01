import { defineStore } from "pinia";

const NOTIFICATIONS_STORAGE_KEY = "social-notifications";

function loadSavedNotifications() {
    const savedNotifications = localStorage.getItem(NOTIFICATIONS_STORAGE_KEY);

    if (!savedNotifications) {
        return [];
    }

    try {
        return JSON.parse(savedNotifications);
    } catch {
        localStorage.removeItem(NOTIFICATIONS_STORAGE_KEY);
        return [];
    }
}

export const useNotificationsStore = defineStore("notifications", {
    state: () => ({
        notifications: loadSavedNotifications()
    }),
    getters: {
        unreadCount: (state) =>
            state.notifications.filter((notification) => !notification.read).length
    },
    actions: {
        loadNotifications() {
            this.notifications = loadSavedNotifications();
        },
        saveNotifications() {
            localStorage.setItem(
                NOTIFICATIONS_STORAGE_KEY,
                JSON.stringify(this.notifications)
            );
        },
        add(message, type = "info", postId = null, userId = null) {
            this.notifications.unshift({
                id: Date.now() + Math.floor(Math.random() * 1000),
                message,
                type,
                postId,
                userId,
                createdAt: new Date().toISOString(),
                read: false
            });
            this.saveNotifications();
        },
        markAsRead(notificationId) {
            const notification = this.notifications.find(
                (item) => item.id === notificationId
            );

            if (!notification) {
                return;
            }

            notification.read = true;
            this.saveNotifications();
        },
        markAllAsRead() {
            this.notifications = this.notifications.map((notification) => ({
                ...notification,
                read: true
            }));
            this.saveNotifications();
        },
        clearNotifications() {
            this.notifications = [];
            this.saveNotifications();
        }
    }
});

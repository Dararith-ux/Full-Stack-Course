import { defineStore } from "pinia";

const UI_STORAGE_KEY = "social-ui";

function loadSavedUi() {
    const savedUi = localStorage.getItem(UI_STORAGE_KEY);

    if (!savedUi) {
        return {
            theme: "light"
        };
    }

    try {
        return JSON.parse(savedUi);
    } catch {
        localStorage.removeItem(UI_STORAGE_KEY);
        return {
            theme: "light"
        };
    }
}

export const useUiStore = defineStore("ui", {
    state: () => ({
        ...loadSavedUi(),
        activeModal: null,
        isLoading: false
    }),
    actions: {
        saveUi() {
            localStorage.setItem(
                UI_STORAGE_KEY,
                JSON.stringify({
                    theme: this.theme
                })
            );
        },
        applyTheme() {
            document.documentElement.dataset.theme = this.theme;
        },
        hydrateTheme() {
            this.applyTheme();
        },
        toggleTheme() {
            this.theme = this.theme === "light" ? "dark" : "light";
            this.saveUi();
            this.applyTheme();
        },
        setLoading(value) {
            this.isLoading = value;
        },
        openModal(modalName) {
            this.activeModal = modalName;
        },
        closeModal() {
            this.activeModal = null;
        }
    }
});

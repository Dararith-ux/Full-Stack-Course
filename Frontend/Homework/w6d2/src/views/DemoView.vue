<template>
    <div class="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors text-white">
        <div class="container mx-auto px-4 py-8">
            <!-- Header with Dark Mode Toggle -->
            <header>
                <h1>Composables Showcase</h1>
                <button @click="toggleDarkMode">Toggle Dark Mode</button>
            </header>

            <!-- Window Size Section -->
            <section>
                <h2>Window Size</h2>
                <p>Width: {{ width }}px | Height: {{ height }}px</p>
            </section>

            <!-- Async State Section -->
            <section>
                <button @click="fetchUser">Fetch User</button>
                <div v-if="loading">Loading...</div>
                <div v-if="userData">{{ userData.name }}</div>
            </section>

            <!-- Clipboard Section -->
            <section>
                <button @click="copyText('Hello!')">Copy</button>
                <span v-if="copied">✓ Copied!</span>
            </section>
        </div>
    </div>
</template>

<script setup>
import axios from 'axios'
import { useWindowSize } from '@/composables/useWindow'
import { useAsyncState } from '@/composables/useFetch'
import { useClipboard } from '@/composables/useClipboard'
const { width, height } = useWindowSize()

const fetchUserData = async () => {
    const response = await axios.get('https://randomuser.me/api/')
    return response.data.results[0]
}

const { copy, copied } = useClipboard()

const copyText = (text) => {
    copy(text)
}

const {
    data: userData,
    loading,
    error,
    execute: fetchUser
} = useAsyncState(fetchUserData)
</script>
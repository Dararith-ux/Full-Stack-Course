<template>
    <div class="bg-white rounded-2xl shadow-md w-72 overflow-hidden cursor-pointer hover:shadow-lg transition-shadow" @click="$emit('click')">
        <div class="h-20 bg-gradient-to-r from-teal-400 to-cyan-500"></div>

        <div class="px-5 pb-5">
            <div class="flex items-end justify-between -mt-8 mb-3">
                <div
                    class="w-14 h-14 rounded-full bg-teal-500 border-4 border-white flex items-center justify-center text-white font-bold text-lg">
                    {{ user.username.charAt(0).toUpperCase() }}
                </div>

                <button
                    class="text-xs font-semibold px-4 py-1.5 rounded-full bg-teal-500 text-white hover:bg-teal-600 transition-colors">
                    Follow
                </button>
            </div>

            <h2 class="text-gray-900 font-semibold text-base">{{ user.name }}</h2>
            <p class="text-gray-400 text-sm mb-3">{{ user.role }} · {{ user.location }}</p>
        </div>
    </div>
</template>
<script>
export default {
    name: "UserCard",
    props: {
        user: {
            type: Object,
            required: true,
        },
    },
};
</script>
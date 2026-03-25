<template>
    <div>
        <bettercanvas-portal data-wxt-shadow-root=""
            style="overflow: visible; position: relative; width: 0px; height: 0px; display: block;"></bettercanvas-portal>
        <header class="bg-white dark:bg-gray-900">
            <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-center">
                <div class="flex h-16 items-center justify-between">
                    <div class="md:flex md:items-center md:gap-12 ">
                        <nav aria-label="Global" class="hidden md:block">
                            <ul class="flex items-center gap-6 text-sm">
                                <li>
                                    <router-link to="/"
                                        class="rounded-md px-3 py-2 text-gray-500 transition hover:text-gray-500/75 dark:text-white dark:hover:text-white/75"
                                        exact-active-class="bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-white">
                                        Home
                                    </router-link>
                                </li>
                                <li>
                                    <router-link to="/about"
                                        class="rounded-md px-3 py-2 text-gray-500 transition hover:text-gray-500/75 dark:text-white dark:hover:text-white/75"
                                        active-class="bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-white">
                                        About
                                    </router-link>
                                </li>

                                <li>
                                    <router-link to="/projects"
                                        class="rounded-md px-3 py-2 text-gray-500 transition hover:text-gray-500/75 dark:text-white dark:hover:text-white/75"
                                        active-class="bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-white">
                                        Projects
                                    </router-link>
                                </li>

                                <li>
                                    <a class="rounded-md px-3 py-2 text-gray-500 transition hover:text-gray-500/75 dark:text-white dark:hover:text-white/75"
                                        href="#">
                                        History
                                    </a>
                                </li>

                                <li>
                                    <a class="rounded-md px-3 py-2 text-gray-500 transition hover:text-gray-500/75 dark:text-white dark:hover:text-white/75"
                                        href="#">
                                        Services
                                    </a>
                                </li>

                                <li>
                                    <a class="rounded-md px-3 py-2 text-gray-500 transition hover:text-gray-500/75 dark:text-white dark:hover:text-white/75"
                                        href="#">
                                        Projects
                                    </a>
                                </li>

                                <li>
                                    <a class="rounded-md px-3 py-2 text-gray-500 transition hover:text-gray-500/75 dark:text-white dark:hover:text-white/75"
                                        href="#">
                                        Blog
                                    </a>
                                </li>
                            </ul>
                        </nav>

                        <div class="relative hidden md:block">
                            <button @click="showMenu = !showMenu" type="button"
                                class="overflow-hidden rounded-full border border-gray-300 shadow-inner dark:border-gray-600">
                                <span class="sr-only">Toggle dashboard menu</span>

                                <img src="../assets/img/pfp.png"
                                    alt="" class="size-10 object-cover">
                            </button>

                            <div v-if="showMenu == true"
                                class="absolute end-0 z-10 mt-0.5 w-56 rounded-md border border-gray-100 bg-white shadow-lg dark:border-gray-800 dark:bg-gray-900"
                                role="menu">
                                <div class="p-2">
                                    <a href="#"
                                        class="block rounded-lg px-4 py-2 text-sm text-gray-500 hover:bg-gray-50 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-300"
                                        role="menuitem">
                                        My profile
                                    </a>

                                    <a href="#"
                                        class="block rounded-lg px-4 py-2 text-sm text-gray-500 hover:bg-gray-50 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-300"
                                        role="menuitem">
                                        My data
                                    </a>

                                    <a href="#"
                                        class="block rounded-lg px-4 py-2 text-sm text-gray-500 hover:bg-gray-50 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-300"
                                        role="menuitem">
                                        Team settings
                                    </a>

                                    <form method="POST" action="#">
                                        <button type="submit"
                                            class="flex w-full items-center gap-2 rounded-lg px-4 py-2 text-sm text-red-700 hover:bg-red-50 dark:text-red-500 dark:hover:bg-red-600/10"
                                            role="menuitem">
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                                stroke-width="1.5" stroke="currentColor" class="size-4">
                                                <path stroke-linecap="round" stroke-linejoin="round"
                                                    d="M9 15 3 9m0 0 6-6M3 9h12a6 6 0 0 1 0 12h-3"></path>
                                            </svg>

                                            Logout
                                        </button>
                                    </form>
                                </div>
                            </div>

                            <div class="block md:hidden">
                                <button
                                    class="rounded-sm bg-gray-100 p-2 text-gray-600 transition hover:text-gray-600/75 dark:bg-gray-800 dark:text-white dark:hover:text-white/75">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="size-5" fill="none"
                                        viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                        <path stroke-linecap="round" stroke-linejoin="round"
                                            d="M4 6h16M4 12h16M4 18h16"></path>
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    </div>
</template>
<script>
import router from '@/router';

export default {
    name: 'NavView',
    data() {
        return {
            showMenu: false,
        }
    },
}
</script>
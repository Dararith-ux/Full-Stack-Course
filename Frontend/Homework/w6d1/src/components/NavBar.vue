<template>
    <div class="w-full">
        <nav class="bg-white border border-gray-200 px-5 flex items-center justify-between h-14 shadow-sm">
            <!-- Logo / Brand -->
            <div class="flex items-center gap-2.5">
                <i class="ti ti-cloud-sun text-amber-400 text-2xl"></i>
                <span class="text-base font-medium text-gray-900 tracking-tight">Cumulus</span>
            </div>

            <!-- Nav Links -->
            <div class="flex items-center gap-1">
                <a href="#"
                    class="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 hover:bg-gray-100 px-3 py-1.5 rounded-lg transition-colors duration-150">
                    <i class="ti ti-home text-base"></i>
                    Today
                </a>
                <a href="#"
                    class="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 hover:bg-gray-100 px-3 py-1.5 rounded-lg transition-colors duration-150">
                    <i class="ti ti-calendar-week text-base"></i>
                    Forecast
                </a>
                <a href="#"
                    class="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 hover:bg-gray-100 px-3 py-1.5 rounded-lg transition-colors duration-150">
                    <i class="ti ti-map-pin text-base"></i>
                    Locations
                </a>
            </div>

            <!-- Action Buttons -->
            <div class="flex items-center gap-2">
                <button
                    class="flex items-center justify-center w-9 h-9 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors duration-150"
                    aria-label="Search">
                    <i class="ti ti-search text-base"></i>
                </button>
                <button
                    class="flex items-center justify-center w-9 h-9 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors duration-150"
                    aria-label="Settings">
                    <i class="ti ti-settings text-base"></i>
                </button>
            </div>

        </nav>
    </div>
</template>
<script>
export default {
    name: 'NavBar',
}
</script>
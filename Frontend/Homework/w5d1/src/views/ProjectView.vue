<template>
    <div>
        <div
            class="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-900 dark:to-gray-800 flex items-center flex-col">
            <div class="text-4xl font-bold text-gray-900 dark:text-white py-8">
                <p>My Projects</p>
            </div>
            <div class="grid grid-cols-4 gap-5 max-w-7xl mx-auto px-6 ">
                <div v-for="project in projects" :key="project.id">
                    <Card :date="project.date" :title="project.title" :techstacks="project.techstacks"/>
                </div>
            </div>
        </div>
    </div>
</template>
<script>
import Card from '../components/Card.vue'
export default {
    name: 'ProjectView',
    components: {
        Card,
    },
    data() {
        return {
            projects:[
                {   
                    id: 1,
                    date: "October 2025",
                    title: "Robotic Hazard Waste Detection",
                    techstacks: ["Python","SSD-MobileNetV2", "TensorFlow"]
                },
                {   
                    id:2,
                    date: "February 2025",
                    title: "Task Management",
                    techstacks: ["HTML","Tailwinds","CSS","Javascript"]
                },
                {   
                    id: 3,
                    date: "October 2025",
                    title: "Robotic Hazard Waste Detection",
                    techstacks: ["Python","SSD-MobileNetV2", "TensorFlow"]
                }
            ]
        }
    },
}
</script>
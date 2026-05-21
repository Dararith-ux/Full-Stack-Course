<template>
    <div
        class="min-h-screen py-6 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-900 dark:to-gray-800 flex items-center flex-col">
        <div class="text-4xl font-bold text-gray-900 dark:text-white py-8">
            <p>My Projects</p>
        </div>
        <div class="grid grid-cols-4 auto-rows-fr gap-5 max-w-7xl mx-auto px-6">
            <div class="h-full" v-for="project in projects" :key="project.id">
                <Card class="h-full" :img="project.img" :date="project.date" :title="project.title"
                    :techstacks="project.techstacks" />
            </div>
        </div>
    </div>
</template>
<script>
import Card from '../components/Card.vue'
import smartParking from '../assets/img/smartparking.jpg'
import financialTracker from '../assets/img/financialtracker.png'
import pillCounter from '../assets/img/pill.png'
import smartParkingSystem from '../assets/img/parking.jpg'
export default {
    name: 'ProjectView',
    components: {
        Card,
    },
    data() {
        return {
            projects: [
                {
                    id: 1,
                    img: "https://osoyoo.com/picture/V2.1_Arduino_Robot_Car/other/1.jpg",
                    date: "October 2025",
                    title: "Robotic Hazard Waste Detection",
                    techstacks: ["Python", "SSD-MobileNetV2", "TensorFlow"]
                },
                {
                    id: 2,
                    img: financialTracker,
                    date: "February 2025",
                    title: "Financial Tracker",
                    techstacks: ["HTML", "Tailwinds", "CSS", "Javascript", "Local storage"]
                },
                {
                    id: 3,
                    img: smartParking,
                    date: "Spring 2026",
                    title: "Miniproject Smart Parking System",
                    techstacks: ["Python", "ESP32", "IoT Components", "Blynk", "Telegram Bot"]
                },
                {
                    id: 4,
                    img: pillCounter,
                    date: "Spring 2026",
                    title: "IoT Final Project Smart Pill Counter System",
                    techstacks: ["Python", "ESP32", "Buzzer","LCD", "ESPCam", "YOLOv8", "ONNX"]
                },
                {
                    id: 5,
                    img: smartParkingSystem,
                    date: "Spring 2026",
                    title: "Smart Parking Management using YOLOv5n and YOLOv8n",
                    techstacks: ["Python", "YOLOv5n", "YOLOv8n", "RoboFlow"]
                },
            ]
        }
    },
}
</script>

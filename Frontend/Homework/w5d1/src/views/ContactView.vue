<template>
    <div class="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-900 dark:to-gray-800 ">
        <div >
            <div class="text-4xl font-bold text-gray-900 dark:text-white py-8 text-center">
                <p>Contact Me</p>
            </div>
            <bettercanvas-portal data-wxt-shadow-root=""
                style="overflow: visible; position: relative; width: 0px; height: 0px; display: block;"></bettercanvas-portal>
            <form action="#" @submit.prevent="submitForm" 
                class="mx-auto max-w-xl space-y-4 rounded-lg border border-gray-300 p-6 dark:border-gray-600 dark:bg-gray-800">
                <div>
                    <label class="block text-sm font-medium text-gray-900 dark:text-white" for="name">
                        Name
                    </label>

                    <input 
                        class="mt-1 px-2 py-2 w-full rounded-lg border-gray-300 focus:border-indigo-500 focus:outline-none dark:border-gray-600 dark:bg-gray-900 dark:text-white"
                        v-model="formdata.name" id="name" type="text" placeholder="Your name">
                    <p v-if="errors.name" class="text-red-600 text-sm px-2 pt-2">{{ errors.name }}</p>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-900 dark:text-white" for="email">
                        Email
                    </label>

                    <input
                        class=" px-2 py-2 mt-1 w-full rounded-lg border-gray-300 focus:border-indigo-500 focus:outline-none dark:border-gray-600 dark:bg-gray-900 dark:text-white"
                        v-model="formdata.email" id="email" type="email" placeholder="Your email">
                    <p v-if="errors.email" class="text-red-600 text-sm px-2 pt-2">{{ errors.email }}</p>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-900 dark:text-white" for="subject">
                        Subject
                    </label>

                    <select
                        class="px-2 py-2 mt-1 w-full rounded-lg border-gray-300 focus:border-indigo-500 focus:outline-none dark:border-gray-600 dark:bg-gray-900 dark:text-white"
                        v-model="formdata.subject" id="subject">
                        <option value="">Select a subject</option>
                        <option value="general-inquiry">General Inquiry</option>
                        <option value="support">Support</option>
                        <option value="feedback">Feedback</option>
                    </select>
                    <p v-if="errors.subject" class="text-red-600 text-sm px-2 pt-2">{{ errors.subject }}</p>
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-900 dark:text-white" for="message">
                        Message
                    </label>

                    <textarea
                        class="mt-1 w-full px-2 py-2 resize-none rounded-lg border-gray-300 focus:border-indigo-500 focus:outline-none dark:border-gray-600 dark:bg-gray-900 dark:text-white"
                        v-model="formdata.message" id="message" rows="4" placeholder="Your message"></textarea>
                    <p v-if="errors.message" class="text-red-600 text-sm px-2 pt-2">{{ errors.message }}</p>
                </div>

                <button
                    class="block w-full rounded-lg border border-indigo-600 bg-indigo-600 px-12 py-3 text-sm font-medium text-white transition-colors hover:bg-transparent hover:text-indigo-600 dark:hover:bg-indigo-700 dark:hover:text-white"
                    type="submit">
                    Send Message
                </button>
            </form>
        </div>
    </div>
</template>
<script>
    export default {
        name: "Contact",
        data(){
            return{
                formdata:{
                    name: "",
                    email: "",
                    subject: "",
                    message: ""
                },
                errors: {},

            }
        },
        methods:{
            validateForm(){
                this.errors = {};
                if(!this.formdata.name){
                    this.errors.name = "Name is required.";
                }
                if(!this.formdata.email){
                    this.errors.email = "Email is required.";
                } else if(!/\S+@\S+\.\S+/.test(this.formdata.email)){
                    this.errors.email = "Email is invalid.";
                }
                if(!this.formdata.subject){
                    this.errors.subject = "Subject is required.";
                }
                if(!this.formdata.message){
                    this.errors.message = "Message is required.";
                }
                return Object.keys(this.errors).length === 0;
            },
            submitForm(){
                if(this.validateForm()){
                    alert("Form submitted successfully!");
                }
            }
        }
    }
</script>
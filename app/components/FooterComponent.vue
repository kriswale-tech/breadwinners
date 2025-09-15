<template>
    <footer class="bg-gradient-to-br from-primary-blue to-primary-blue/90 text-white">
        <div class="max-width py-16">
            <!-- Main Footer Content -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                <!-- Brand Section -->
                <div class="lg:col-span-2">
                    <div class="flex items-center mb-6">
                        <div class="w-12 h-12 bg-primary-yellow rounded-full flex items-center justify-center mr-4">
                            <Icon name="mdi:bread" class="text-2xl text-primary-blue" />
                        </div>
                        <h3 class="text-2xl font-bold font-montserrat">Bread Winners</h3>
                    </div>
                    <p class="text-gray-200 mb-6  leading-relaxed max-w-md">
                        Fresh, artisanal bread baked daily with love and tradition.
                        From classic loaves to specialty creations, we bring the finest
                        bread to your table.
                    </p>
                    <!-- Social Media Links -->
                    <div class="flex space-x-4">
                        <a href="#"
                            class="w-10 h-10 bg-primary-yellow/20 hover:bg-primary-yellow rounded-full flex items-center justify-center transition-all duration-300 hover:text-primary-blue hover:scale-110">
                            <Icon name="mdi:facebook" class="  text-xl" />
                        </a>
                        <a href="#"
                            class="w-10 h-10 bg-primary-yellow/20 hover:bg-primary-yellow rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:text-primary-blue">
                            <Icon name="mdi:instagram" class=" hover:text-primary-blue text-xl" />
                        </a>
                        <a href="#"
                            class="w-10 h-10 bg-primary-yellow/20 hover:bg-primary-yellow rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:text-primary-blue">
                            <Icon name="mdi:twitter" class=" hover:text-primary-blue text-xl" />
                        </a>
                        <a href="#"
                            class="w-10 h-10 bg-primary-yellow/20 hover:bg-primary-yellow rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:text-primary-blue">
                            <Icon name="mdi:whatsapp" class=" hover:text-primary-blue text-xl" />
                        </a>
                    </div>
                </div>

                <!-- Contact Information -->
                <div>
                    <h4 class="text-lg font-bold mb-6 font-montserrat text-primary-yellow">Contact Us</h4>
                    <div class="space-y-4">
                        <div class="flex items-start">
                            <Icon name="mdi:phone" class="text-primary-yellow text-xl mr-3 mt-1" />
                            <div>
                                <p class="font-semibold">Phone</p>
                                <p class="text-gray-200">+233 24 123 4567</p>
                                <p class="text-gray-200">+233 30 987 6543</p>
                            </div>
                        </div>
                        <div class="flex items-start">
                            <Icon name="mdi:email" class="text-primary-yellow text-xl mr-3 mt-1" />
                            <div>
                                <p class="font-semibold">Email</p>
                                <p class="text-gray-200">info@breadwinners.com</p>
                                <p class="text-gray-200">orders@breadwinners.com</p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Location & Hours -->
                <div>
                    <h4 class="text-lg font-bold mb-6 font-montserrat text-primary-yellow">Visit Us</h4>
                    <div class="space-y-4">
                        <div class="flex items-start">
                            <Icon name="mdi:map-marker" class="text-primary-yellow text-xl mr-3 mt-1" />
                            <div>
                                <p class="font-semibold">Location</p>
                                <p class="text-gray-200">123 Baker Street</p>
                                <p class="text-gray-200">Accra, Ghana</p>
                            </div>
                        </div>
                        <div class="flex items-start">
                            <Icon name="mdi:clock" class="text-primary-yellow text-xl mr-3 mt-1" />
                            <div>
                                <p class="font-semibold">Hours</p>
                                <p class="text-gray-200">Mon - Fri: 6:00 AM - 8:00 PM</p>
                                <p class="text-gray-200">Sat - Sun: 7:00 AM - 7:00 PM</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Decorative Divider -->
            <div class="border-t border-primary-yellow/30 mb-8"></div>

            <!-- Bottom Section -->
            <div class="flex flex-col md:flex-row justify-between items-center">
                <!-- Copyright -->
                <div class="text-center md:text-left mb-4 md:mb-0">
                    <p class="text-gray-200 font-lato">
                        © {{ currentYear }} Bread Winners. All rights reserved.
                    </p>
                </div>

                <!-- Quick Links -->
                <div class="flex flex-wrap justify-center md:justify-end space-x-6">
                    <a href="#"
                        class="text-gray-200 hover:text-primary-yellow transition-colors duration-300 font-lato">Privacy
                        Policy</a>
                    <a href="#"
                        class="text-gray-200 hover:text-primary-yellow transition-colors duration-300 font-lato">Terms
                        of Service</a>
                    <a href="#"
                        class="text-gray-200 hover:text-primary-yellow transition-colors duration-300 font-lato">Delivery
                        Info</a>
                </div>
            </div>
        </div>

        <!-- Floating Bread Icon -->
        <div
            class="absolute bottom-4 right-4 w-16 h-16 bg-primary-yellow/20 rounded-full flex items-center justify-center opacity-50">
            <Icon name="mdi:bread" class="text-3xl text-primary-yellow" />
        </div>
    </footer>
</template>

<script setup lang="ts">
import { computed } from 'vue'

// Get current year for copyright
const currentYear = computed(() => new Date().getFullYear())
</script>

<style scoped>
/* Custom gradient animation for the footer */
footer {
    position: relative;
    overflow: hidden;
}

footer::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(45deg,
            rgba(237, 218, 82, 0.1) 0%,
            transparent 50%,
            rgba(237, 218, 82, 0.1) 100%);
    pointer-events: none;
}

/* Hover effects for social icons */
.social-icon {
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.social-icon:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(237, 218, 82, 0.3);
}
</style>

<template>
    <div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div class="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-x-scroll">
            <!-- Modal Header -->
            <div class="flex justify-between items-center p-4">
                <h2 class="text-2xl font-bold font-montserrat">Killer Deals 🔥</h2>
                <button @click="$emit('close')"
                    class="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
                    <Icon name="mdi:close" class="text-xl" />
                </button>
            </div>

            <!-- Modal Content -->
            <div class="p-6">
                <!-- Top Section: Image and Description -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <!-- Image Side -->
                    <div class="relative h-64 rounded-2xl overflow-hidden">
                        <NuxtImg :src="deal.image" :alt="deal.name" class="w-full h-full object-cover" />
                    </div>

                    <!-- Description Side -->
                    <div class="flex flex-col justify-center">
                        <h3 class="text-3xl font-bold text-gray-800 mb-4 font-montserrat">{{ deal.name }}</h3>
                        <p class="text-gray-600 mb-6 font-lato leading-relaxed">{{ deal.description }}</p>
                        <div class="text-4xl font-bold text-primary-blue font-montserrat">
                            ₵{{ deal.price.toFixed(2) }}
                        </div>
                    </div>
                </div>

                <!-- Bottom Section: Related Bread Items -->
                <div>
                    <h4 class="text-xl font-bold mb-4 font-montserrat">Options</h4>
                    <div class="overflow-x-auto hide-scrollbar">
                        <div class="flex space-x-4 pb-4">
                            <div v-for="bread in relatedBreads" :key="bread.id" class="flex-shrink-0 w-52">
                                <CardsSingleBreadCard :bread="bread" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import breadData from '~/lib/breadData.json'

// Props
interface Deal {
    id: number
    name: string
    description: string
    price: number
    image: string
    category: string
    ingredients: string[]
    allergens: string[]
}

const props = defineProps<{
    deal: Deal
}>()

// Emits
defineEmits<{
    close: []
}>()

// Get related bread items (first 4 items from breadData)
const relatedBreads = breadData.slice(0)
</script>

<style scoped>
/* Custom scrollbar for horizontal scroll */
.overflow-x-auto::-webkit-scrollbar {
    height: 6px;
}

.overflow-x-auto::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 3px;
}

.overflow-x-auto::-webkit-scrollbar-thumb {
    background: #c1c1c1;
    border-radius: 3px;
}

.overflow-x-auto::-webkit-scrollbar-thumb:hover {
    background: #a8a8a8;
}
</style>

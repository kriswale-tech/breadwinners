<template>
    <div class="bg-white rounded-3xl relative">
        <!-- Image Section -->
        <div class="relative h-36 overflow-hidden p-2">
            <NuxtImg :src="bread.image" :alt="bread.name" class="w-full h-full object-cover rounded-[16px]" />
        </div>

        <!-- Content Section -->
        <div class="p-2 text-center">
            <!-- Bread Name -->
            <h3 class="font-semibold text-lg text-gray-800 mb-1 font-montserrat">
                {{ bread.name }}
            </h3>

            <!-- Description -->
            <p class="text-gray-600 mb-2 text-sm  font-lato">
                {{ bread.description }}
            </p>

            <!-- Price -->
            <p class="text-2xl font-bold text-primary-blue mb-6 font-montserrat">
                ₵{{ bread.price.toFixed(2) }}
            </p>

            <!-- Add to Basket Button - Custom Design Area -->
            <div
                class="absolute -bottom-4 left-[50%] translate-x-[-50%] rounded-full py-2 px-4 border border-gray-300  bg-white hover:scale-110 active:scale-95 transition-all duration-300">
                <span class="text-sm text-black whitespace-nowrap">Add to Basket</span>

            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
// Props
interface Bread {
    id: number
    name: string
    description: string
    price: number
    image: string
}

const props = defineProps<{
    bread: Bread
}>()
</script>

<style scoped></style>
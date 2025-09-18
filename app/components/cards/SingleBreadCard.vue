<template>
    <div class="bg-white rounded-3xl relative snap-center">
        <!-- Image Section -->
        <div class="relative h-36 overflow-hidden p-2">
            <NuxtImg :src="bread.imageUrl" :alt="bread.name" class="w-full h-full object-cover rounded-[16px]" />
        </div>

        <!-- Content Section -->
        <div class="p-2 text-center">
            <!-- Bread Name -->
            <h3 class="font-semibold text-responsive uppercase text-gray-800 mb-1 font-montserrat">
                {{ bread.name }}
            </h3>

            <!-- Description -->
            <p class="text-gray-600 mb-2 text-xs sm:text-sm font-lato">
                {{ bread.description }}
            </p>

            <!-- Price -->
            <p class="text-lg sm:text-2xl font-bold text-primary-blue mb-4 sm:mb-6 font-montserrat">
                ₵{{ bread.price.toFixed(2) }}
            </p>

            <!-- Add to Basket Button - Custom Design Area -->
            <div @click="addToOrder"
                class="absolute -bottom-3 sm:-bottom-4 left-[50%] translate-x-[-50%] rounded-full py-1.5 sm:py-2 px-3 sm:px-4 border border-gray-300 bg-white hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
                :class="{ '!bg-red-300 !text-white': addedToOrder }">
                <span class="text-xs sm:text-sm text-black whitespace-nowrap">
                    <ClientOnly>
                        {{ addedToOrder ? 'Remove from Basket' : 'Add to Basket' }}
                        <template #fallback>
                            Add to Basket
                        </template>
                    </ClientOnly>
                </span>

            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import type { BreadType, Option } from '~/types/breadTypes';

// Props
const { bread } = defineProps<{
    bread: BreadType | Option
}>()

const orderStore = useOrderStore()

const addedToOrder = computed(() => {
    return orderStore.order.some((item) => item._id === bread._id)
})


const addToOrder = () => {
    addedToOrder.value ? orderStore.removeFromOrder(bread._id) : orderStore.addToOrder(bread)
}
</script>

<style scoped></style>
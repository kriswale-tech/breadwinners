<template>
    <div class="relative bg-cover bg-center bg-no-repeat min-h-48 rounded-3xl overflow-hidden snap-center"
        :style="{ backgroundImage: `url(${props.bread.imageUrl})` }">

        <!-- Gradient Overlay -->
        <div class="absolute inset-0 bg-gradient-to-r from-transparent via-black/30 to-black/85"></div>

        <!-- Content positioned on the right -->
        <div class="relative flex items-center justify-end p-6 min-h-48">
            <div class="text-right text-white max-w-[80%] lg:max-w-[65%]">
                <!-- Title -->
                <h3 class="text-lg uppercase font-bold mb-2 font-montserrat drop-shadow-lg">
                    {{ props.bread.name }}
                </h3>

                <!-- Description -->
                <p class="text-sm mb-3  drop-shadow-lg">
                    {{ props.bread?.includes?.join(', ') }}
                </p>

                <!-- Price -->
                <p class="text-2xl font-bold mb-4 font-montserrat drop-shadow-lg">
                    ₵{{ props.bread.price.toFixed(2) }}
                </p>

                <!-- Add to Basket Button -->
                <div class="flex justify-end">
                    <button @click="addToOrder"
                        class="bg-black text-white px-6 py-3 rounded-full font-semibold hover:bg-gray-800 hover:scale-105 active:scale-95 transition-all duration-300 font-montserrat"
                        :class="{ '!bg-red-300 !text-white': addedToOrder }">
                        <ClientOnly>
                            {{ addedToOrder ? 'Remove from Basket' : 'Add Combo to Basket' }}
                            <template #fallback>
                                Add to Basket
                            </template>
                        </ClientOnly>
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import type { BreadType } from '~/types/breadTypes';

// Props


const props = defineProps<{
    bread: BreadType
}>()

const addedToOrder = computed(() => {
    return orderStore.order.some((item) => item._id === props.bread._id)
})

const orderStore = useOrderStore()

const addToOrder = () => {
    addedToOrder.value ? orderStore.removeFromOrder(props.bread._id) : orderStore.addToOrder(props.bread)
}
</script>

<style scoped></style>
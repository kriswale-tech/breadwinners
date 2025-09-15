<template>
    <div class="relative bg-cover bg-center bg-no-repeat min-h-48 rounded-3xl overflow-hidden"
        :style="{ backgroundImage: `url(${props.bread.image})` }">

        <!-- Gradient Overlay -->
        <div class="absolute inset-0 bg-gradient-to-r from-transparent via-black/30 to-black/85"></div>

        <!-- Content positioned on the right -->
        <div class="relative flex items-center justify-end p-6 min-h-48">
            <div class="text-right text-white max-w-[60%]">
                <!-- Title -->
                <h3 class="text-lg uppercase font-bold mb-2 font-montserrat drop-shadow-lg">
                    {{ props.bread.name }}
                </h3>

                <!-- Description -->
                <p class="text-sm mb-3  drop-shadow-lg">
                    {{ props.bread.description }}
                </p>

                <!-- Price -->
                <p class="text-2xl font-bold mb-4 font-montserrat drop-shadow-lg">
                    ₵{{ props.bread.price.toFixed(2) }}
                </p>

                <!-- Add to Basket Button -->
                <div class="flex justify-end">
                    <button
                        class="bg-black text-white px-6 py-3 rounded-full font-semibold hover:bg-gray-800 hover:scale-105 active:scale-95 transition-all duration-300 font-montserrat">
                        Add Combo to Basket
                    </button>
                </div>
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
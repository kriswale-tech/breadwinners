<template>
    <div class="relative bg-cover bg-center bg-no-repeat min-h-64 rounded-3xl overflow-hidden hover:scale-105 transition-all duration-300 cursor-pointer active:scale-95"
        @click="emit('addToBasket', props.bread)" :style="{ backgroundImage: `url(${props.bread.image})` }">

        <!-- Gradient Overlay -->
        <div class="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/85"></div>

        <!-- Content positioned on the right -->
        <div class="relative flex items-end px-4 pb-2 pt-6 min-h-64">
            <div class="text-center text-white">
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
    category: string
    ingredients: string[]
    allergens: string[]
}

const props = defineProps<{
    bread: Bread
}>()

// Emits
const emit = defineEmits<{
    addToBasket: [data: Bread]
}>()
</script>

<style scoped></style>
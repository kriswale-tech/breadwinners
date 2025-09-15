<template>
    <section class="bg-primary-blue/5 py-20">
        <div class="max-width">
            <h2 class="text-3xl font-lora text-center mb-8">Signature Bread</h2>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-x-6 gap-y-12">
                <CardsSingleBreadCard v-for="bread in breadData" :key="bread.id" :bread="bread" />
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import breadData from '~/lib/breadData.json'

// Type the bread data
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
</script>

<style scoped></style>
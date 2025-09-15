<template>
    <section class="bg-primary-blue/5 py-20">
        <div class="max-width">
            <h2 class="text-3xl font-lora text-center mb-8">Killer Deals</h2>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-x-6 gap-y-12">
                <CardsKillerDealsCard v-for="bread in breadData" :key="bread.id" :bread="bread"
                    @add-to-basket="(data) => selectedDeal = data" />
            </div>
        </div>

        <KillerDealsAddModal v-if="selectedDeal" :deal="selectedDeal" @close="selectedDeal = null" />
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

const selectedDeal = ref<Bread | null>(null)
</script>

<style scoped></style>
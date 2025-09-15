<template>
    <section class="bg-primary-yellow/5 py-20">
        <div class="max-width">
            <h2 class="text-3xl font-lora text-center mb-8">Killer Deals</h2>

            <div
                class="grid grid-flow-col auto-cols-[16rem] gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide p-4 hide-scrollbar">
                <CardsKillerDealsCard v-for="bread in killerDealsBreads" :key="bread.id" :bread="bread"
                    @add-to-basket="(data) => selectedDeal = data" />
            </div>
        </div>

        <KillerDealsAddModal v-if="selectedDeal" :deal="selectedDeal" @close="selectedDeal = null" />
    </section>
</template>

<script setup lang="ts">
import type { BreadType } from '~/types/breadTypes';
// Type the bread data
const props = defineProps<{
    killerDealsBreads: BreadType[]
}>()
const { killerDealsBreads } = toRefs(props)

const selectedDeal = ref<BreadType | null>(null)
</script>

<style scoped></style>
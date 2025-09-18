<template>
    <section class="bg-primary-yellow/5 py-responsive">
        <div class="max-width">
            <h2 class="text-responsive-xl font-lora text-center mb-4 sm:mb-8">Killer Deals</h2>

            <div
                class="grid grid-flow-col auto-cols-[14rem] sm:auto-cols-[16rem] gap-responsive overflow-x-auto snap-x snap-mandatory scrollbar-hide p-2 sm:p-4 hide-scrollbar">
                <CardsKillerDealsCard v-for="bread in killerDealsBreads" :key="bread._id" :bread="bread"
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
<template>
    <section class="bg-primary-blue/5 py-20">
        <div class="max-width">
            <div class="">
                <h2 class="text-3xl font-lora text-center mb-8">Combo Packages</h2>
            </div>
            <div
                class="grid grid-flow-col auto-cols-[28rem] gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide p-4 hide-scrollbar">
                <CardsComboPackagesCard v-for="bread in comboPackages" :key="bread.id" :bread="bread" />
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import type { BreadType } from '~/types/breadTypes';

// Type the bread data
const { comboPackages } = defineProps<{
    comboPackages: BreadType[]
}>()
</script>

<style scoped></style>
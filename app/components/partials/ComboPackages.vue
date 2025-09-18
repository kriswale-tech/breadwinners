<template>
    <section class="bg-primary-blue/5 py-responsive">
        <div class="max-width">
            <div class="">
                <h2 class="text-responsive-xl font-lora text-center mb-4 sm:mb-8">Combo Packages</h2>
            </div>
            <div
                class="grid grid-flow-col auto-cols-[24rem] sm:auto-cols-[28rem] gap-responsive overflow-x-auto snap-x snap-mandatory scrollbar-hide p-2 sm:p-4 hide-scrollbar">
                <CardsComboPackagesCard v-for="bread in comboPackages" :key="bread._id" :bread="bread" />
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
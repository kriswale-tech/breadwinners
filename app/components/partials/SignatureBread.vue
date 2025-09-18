<template>
    <section class="bg-primary-blue/5 py-responsive">
        <div class="max-width">
            <h2 class="text-responsive-xl font-lora text-center mb-4 sm:mb-8">Signature Bread</h2>

            <div
                class="grid grid-flow-col auto-cols-[12rem] sm:auto-cols-[16rem] gap-responsive overflow-x-auto snap-x snap-mandatory scrollbar-hide p-2 sm:p-4 hide-scrollbar">
                <CardsSingleBreadCard v-for="bread in signatureBreads" :key="bread._id" :bread="bread" />
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import type { BreadType } from '~/types/breadTypes';

// Type the bread data
const { signatureBreads } = defineProps<{
    signatureBreads: BreadType[]
}>()
</script>

<style scoped></style>
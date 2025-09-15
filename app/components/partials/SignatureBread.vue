<template>
    <section class="bg-primary-blue/5 py-20">
        <div class="max-width">
            <h2 class="text-3xl font-lora text-center mb-8">Signature Bread</h2>

            <div
                class="grid grid-flow-col auto-cols-[16rem] gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide p-4 hide-scrollbar">
                <CardsSingleBreadCard v-for="bread in signatureBreads" :key="bread.id" :bread="bread" />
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
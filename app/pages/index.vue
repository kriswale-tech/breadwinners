<template>
    <main>
        <header class="py-responsive ">
            <h1 class="text-3xl sm:text-4xl lg:text-6xl font-lora text-center font-semibold">Freshly Baked Bread
                Everyday!
            </h1>

            <p class="text-center text-responsive max-w-2xl mx-auto mt-2 sm:mt-4 font-lato font-medium">
                Classic buns 🥯, tasty rolls 🥐, and me ne woa packs for you and the geng — let's rise together, because
                life's
                butter with <span class="text-primary-blue">Bread Winners</span> 😉.
            </p>
        </header>

        <!-- signature bread -->
        <div class="">
            <PartialsSignatureBread :signatureBreads="breadStore.signatureBreads" />
            <PartialsKillerDeals :killerDealsBreads="breadStore.killerDealsBreads" />
            <PartialsComboPackages :comboPackages="breadStore.comboPackages" />
        </div>
    </main>
</template>

<script setup lang="ts">
import { useBreadStore } from '~/stores/bread';

const breadStore = useBreadStore();

// import type { SanityDocument } from "@sanity/client";
import { breadsQuery } from '~/utils/sanity';
import { sanity } from '~/utils/sanity';
const { data: breadTypes, pending, error } = await useAsyncData("breadTypes", () =>
    sanity.fetch(breadsQuery)
);

// Access the reactive data properly
console.log("breadTypes", breadTypes.value);

// Watch for data changes
watch(breadTypes, (newData) => {
    console.log("breadTypes updated:", newData);
}, { immediate: true });

// Use callOnce to fetch bread data only once when the page is mounted
await callOnce('fetchBreadsFromSanity', () => breadStore.fetchBreadsFromSanity());
</script>
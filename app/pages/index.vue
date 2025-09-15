<template>
    <main>
        <header class="py-20">
            <h1 class="text-6xl font-lora font  text-center ">Freshly Baked Bread Everyday!</h1>

            <p class="text-center text-2xl max-w-2xl mx-auto mt-4 font-dancing-script font-medium">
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
</script>
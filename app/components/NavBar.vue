<template>
    <nav>
        <div class="max-width py-4">
            <div class="flex justify-between items-center">
                <NuxtLink to="https://google.com" target="_blank">
                    <span class="flex items-center gap-2">
                        <Icon class="text-2xl" name="material-symbols:location-on" /> <span>UG, Legon</span>
                    </span>
                </NuxtLink>

                <!-- logo -->
                <div class="">
                    <h2 class="text-3xl font-bold font-lora tracking-tighter text-primary-blue bg-primary-yellow p-1 ">
                        Bread Winners</h2>
                </div>

                <!-- cart -->
                <div class="">
                    <div class="size-14">
                        <NuxtImg src="/images/breadbasket.png" class="w-full h-full object-cover" alt="cart" />
                    </div>
                </div>
            </div>
        </div>
    </nav>
</template>

<script setup lang="ts">

</script>

<style scoped></style>
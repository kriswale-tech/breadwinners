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
                <div class="relative">
                    <CartItem size="md" @click="openCart" />
                </div>
            </div>
        </div>
    </nav>

    <!-- Sticky Cart Icon (appears when scrolling) -->
    <div v-if="showStickyCart" class="fixed top-4 right-4 z-50 transition-all duration-300 transform hover:scale-110">
        <CartItem size="lg" variant="sticky" @click="openCart" />
    </div>

    <!-- Cart Sidebar -->
    <CartSidebar :is-open="isCartOpen" @close="closeCart" />
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

// Refs
const showStickyCart = ref(false)
const isCartOpen = ref(false)


// Scroll handler
const handleScroll = () => {
    showStickyCart.value = window.scrollY > 100
}

// Cart methods
const openCart = () => {
    isCartOpen.value = true
}

const closeCart = () => {
    isCartOpen.value = false
}

// Lifecycle
onMounted(() => {
    window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped></style>
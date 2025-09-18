<template>
    <div class="fixed inset-0 z-50 overflow-hidden" :class="isOpen ? 'pointer-events-auto' : 'pointer-events-none'">
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-black/50 transition-opacity duration-300"
            :class="isOpen ? 'opacity-100' : 'opacity-0'" @click="closeBasket"></div>

        <!-- Sidebar -->
        <div class="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl transform transition-transform duration-300 ease-in-out flex flex-col"
            :style="{ transform: isOpen ? 'translateX(0)' : 'translateX(100%)' }">

            <!-- Header -->
            <div class="flex items-center justify-between p-4 border-b flex-shrink-0">
                <h2 class="text-2xl font-semibold font-montserrat">Your Bread Basket</h2>
                <div class="flex items-center space-x-2">
                    <button @click="orderStore.clearOrder"
                        class="px-3 py-1 text-sm bg-red-100 text-red-600 rounded-full hover:bg-red-200 transition-colors font-lato">
                        Clear All
                    </button>
                    <button @click="closeBasket"
                        class="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center hover:bg-gray-800 transition-colors">
                        <Icon name="mdi:close" class="text-xl" />
                    </button>
                </div>
            </div>

            <!-- Basket Items -->
            <div class="flex-1 overflow-y-auto p-4 min-h-0">
                <div v-if="orderStore.order.length === 0" class="text-center py-12">
                    <Icon name="mdi:basket-outline" class="text-6xl text-gray-300 mx-auto mb-4" />
                    <p class="text-gray-500 font-lato">Your basket is empty</p>
                </div>

                <div v-else class="space-y-4">
                    <div v-for="item in orderStore.order" :key="item._id" class="bg-gray-50 p-4 rounded-lg">
                        <div class="flex items-center space-x-4 mb-4">
                            <!-- Item Image -->
                            <div class="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                                <NuxtImg :src="item.imageUrl" :alt="item.name" class="w-full h-full object-cover" />
                            </div>

                            <!-- Item Details -->
                            <div class="flex-1 min-w-0">
                                <h3 class="font-semibold text-gray-800 font-montserrat truncate">{{ item.name }}</h3>
                                <p class="text-sm text-gray-600 font-lato">{{ item.includes?.join(', ') }}</p>
                                <p class="text-sm text-gray-600 font-lato mt-1">₵{{ item.price.toFixed(2) }}</p>
                            </div>
                        </div>

                        <!-- Quantity Controls -->
                        <div class="flex items-center space-x-1">
                            <button @click="orderStore.decreaseQuantity(item._id)"
                                class="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center hover:bg-gray-800 transition-colors">
                                <Icon name="mdi:minus" class="text-2xl " />
                            </button>
                            <span class="px-1 text-center font-semibold">{{ item.quantity }}</span>
                            <button @click="orderStore.increaseQuantity(item._id)"
                                class="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center hover:bg-gray-800 transition-colors">
                                <Icon name="mdi:plus" class="text-2xl" />
                            </button>
                            <button @click="orderStore.removeFromOrder(item._id)" class="ml-auto">
                                <Icon name="heroicons:trash" class="text-2xl text-red-500" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Footer -->
            <div v-if="orderStore.order.length > 0" class="border-t p-4 flex-shrink-0">
                <!-- Total -->
                <div class="flex justify-between items-center mb-4">
                    <span class="text-lg font-semibold font-montserrat">Total:</span>
                    <span class="text-2xl font-bold text-primary-blue font-montserrat">₵{{
                        orderStore.totalPrice.toFixed(2)
                        }}</span>
                </div>

                <!-- Checkout Button -->
                <NuxtLink to="/checkout" @click="closeBasket">
                    <button
                        class="w-full bg-black text-white py-3 rounded-full font-semibold hover:bg-gray-800 transition-colors font-montserrat cursor-pointer">
                        Proceed to Checkout
                    </button>
                </NuxtLink>

            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const orderStore = useOrderStore()

// Props
const props = defineProps<{
    isOpen: boolean
}>()

// Emits
const emit = defineEmits<{
    close: []
}>()

// Methods
const closeBasket = () => {
    emit('close')
}

</script>

<style scoped>
/* Custom scrollbar */
.overflow-y-auto::-webkit-scrollbar {
    width: 4px;
}

.overflow-y-auto::-webkit-scrollbar-track {
    background: #f1f1f1;
}

.overflow-y-auto::-webkit-scrollbar-thumb {
    background: #c1c1c1;
    border-radius: 2px;
}

.overflow-y-auto::-webkit-scrollbar-thumb:hover {
    background: #a8a8a8;
}
</style>

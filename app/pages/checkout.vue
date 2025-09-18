<template>
    <div class="min-h-screen bg-gray-50 py-8">
        <div class="max-w-4xl mx-auto px-4">
            <!-- Header -->
            <div class="mb-4 sm:mb-8">
                <h1 class="text-responsive-xl font-bold text-gray-900 font-montserrat mb-2">Checkout</h1>
                <p class="text-responsive text-gray-600 font-lato">Review and edit your order before proceeding</p>
            </div>

            <!-- Empty Basket State -->
            <div v-if="orderStore.order.length === 0" class="text-center py-8 sm:py-16">
                <Icon name="mdi:basket-outline" class="text-6xl sm:text-8xl text-gray-300 mx-auto mb-4 sm:mb-6" />
                <h2 class="text-responsive-lg font-semibold text-gray-700 font-montserrat mb-2">Your basket is empty
                </h2>
                <p class="text-responsive text-gray-500 font-lato mb-6 sm:mb-8">Add some delicious bread to get started!
                </p>
                <NuxtLink to="/"
                    class="inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 bg-primary-blue text-white rounded-full text-sm sm:text-base font-semibold hover:bg-blue-700 transition-colors font-montserrat">
                    <Icon name="mdi:arrow-left" class="mr-2" />
                    Continue Shopping
                </NuxtLink>
            </div>

            <!-- Order Items -->
            <div v-else class="space-y-4 sm:space-y-6">
                <!-- Order Summary Card -->
                <div class="bg-white rounded-2xl shadow-sm border p-responsive">
                    <div class="flex items-center justify-between mb-4 sm:mb-6">
                        <h2 class="text-responsive-lg font-semibold text-gray-900 font-montserrat">Order Summary</h2>
                        <button @click="orderStore.clearOrder"
                            class="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm bg-red-100 text-red-600 rounded-full hover:bg-red-200 transition-colors font-lato">
                            Clear All Items
                        </button>
                    </div>

                    <!-- Items List -->
                    <div class="space-y-4">
                        <div v-for="item in orderStore.order" :key="item._id"
                            class="flex md:items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors justify-between flex-col md:flex-row ">

                            <div class="flex items-start gap-4 md:w-[60%]">
                                <!-- Item Image -->
                                <div class="size-20 rounded-lg overflow-hidden flex-shrink-0">
                                    <NuxtImg :src="item.imageUrl" :alt="item.name" class="w-full h-full object-cover" />
                                </div>

                                <!-- Item Details -->
                                <div class="flex-1 min-w-0">
                                    <h3 class="font-semibold text-gray-900 font-montserrat text-lg">{{ item.name }}</h3>
                                    <p class="text-sm text-gray-600 font-lato mt-">{{ item.description }}</p>
                                    <div v-if="item.includes && item.includes.length > 0" class="mt-">
                                        <p class="text-xs text-gray-500 font-lato">
                                            <span class="font-medium">Includes:</span> {{ item.includes.join(', ') }}
                                        </p>
                                    </div>
                                    <p class="text-lg font-bold text-primary-blue font-montserrat mt-1">
                                        ₵{{ item.price.toFixed(2) }}
                                    </p>
                                </div>
                            </div>

                            <div class="flex items-center gap-4 md:w-[40%] shrink-0">
                                <!-- Quantity Controls -->
                                <div class="flex items-center ">
                                    <button @click="orderStore.decreaseQuantity(item._id)"
                                        class="size-8 md:size-10 rounded-full bg-gray-200 text-gray-700 flex items-center justify-center hover:bg-gray-300 transition-colors">
                                        <Icon name="mdi:minus" class="text-xl" />
                                    </button>

                                    <div class="min-w-[3rem] text-center">
                                        <span class="text-lg font-semibold text-gray-900">{{ item.quantity }}</span>
                                    </div>

                                    <button @click="orderStore.increaseQuantity(item._id)"
                                        class="size-8 md:size-10 rounded-full bg-gray-200 text-gray-700 flex items-center justify-center hover:bg-gray-300 transition-colors">
                                        <Icon name="mdi:plus" class="text-xl" />
                                    </button>
                                </div>

                                <!-- Item Total -->
                                <div class="text-right ">
                                    <p class="text-lg font-bold text-gray-900 font-montserrat">
                                        ₵{{ (item.price * item.quantity).toFixed(2) }}
                                    </p>
                                </div>

                                <!-- Remove Button -->
                                <button @click="orderStore.removeFromOrder(item._id)"
                                    class="size-8 md:size-10 shrink-0 rounded-full bg-red-100 text-red-600 flex items-center justify-center hover:bg-red-200 transition-colors">
                                    <Icon name="mdi:trash-can-outline" class="text-lg" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Order Total -->
                <div class="bg-white rounded-2xl shadow-sm border p-6">
                    <div class="flex justify-between items-center">
                        <div>
                            <h3 class="text-lg font-semibold text-gray-900 font-montserrat">Total Items</h3>
                            <p class="text-sm text-gray-600 font-lato">{{ orderStore.itemCount }} products</p>
                            <p class="text-sm text-gray-600 font-lato">{{ orderStore.totalQuantity }} items in total</p>
                        </div>
                        <div class="text-right">
                            <h3 class="text-2xl font-bold text-primary-blue font-montserrat">
                                ₵{{ orderStore.totalPrice.toFixed(2) }}
                            </h3>
                            <p class="text-sm text-gray-600 font-lato">Total Amount</p>
                        </div>
                    </div>
                </div>

                <!-- Action Buttons -->
                <div class="flex flex-col sm:flex-row gap-4">
                    <NuxtLink to="/"
                        class="flex-1 flex items-center justify-center px-6 py-3 border border-gray-300 text-gray-700 rounded-full font-semibold hover:bg-gray-50 transition-colors font-montserrat">
                        <Icon name="mdi:arrow-left" class="mr-2" />
                        Continue Shopping
                    </NuxtLink>

                    <button @click="openOrderForm"
                        class="flex-1 flex items-center justify-center px-6 py-3 bg-primary-blue text-white rounded-full font-semibold hover:bg-blue-700 transition-colors font-montserrat">
                        <Icon name="mdi:credit-card" class="mr-2" />
                        Proceed to Order
                    </button>
                </div>
            </div>
        </div>

        <!-- Order Form Modal -->
        <OrderForm :is-open="showOrderForm" @close="closeOrderForm" @order-placed="handleOrderPlaced" />

        <!-- Order Success Modal -->
        <OrderSuccessful v-if="showOrderSuccess" :order-data="orderData" @continue="handleContinueShopping" />
    </div>
</template>

<script setup lang="ts">
const orderStore = useOrderStore()

// Set page title
useHead({
    title: 'Checkout - Bread Winners'
})

// Order form modal state
const showOrderForm = ref(false)
const showOrderSuccess = ref(false)
const orderData = ref<any>(null)

// Methods
const openOrderForm = () => {
    showOrderForm.value = true
}

const closeOrderForm = () => {
    showOrderForm.value = false
}

const handleOrderPlaced = (data: any) => {
    console.log('Order placed:', data)
    // Store the order data and show success modal
    orderData.value = data
    showOrderForm.value = false
    showOrderSuccess.value = true
}

const handleContinueShopping = () => {
    showOrderSuccess.value = false
    orderData.value = null
    // Navigate to home page
    navigateTo('/')
}
</script>

<style scoped></style>
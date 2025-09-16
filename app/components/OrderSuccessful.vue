<template>
    <!-- Modal Backdrop -->
    <div class="fixed inset-0 z-50 overflow-hidden">
        <div class="absolute inset-0 bg-black/50 transition-opacity duration-300 opacity-100"></div>

        <!-- Modal Content -->
        <div class="absolute inset-0 flex items-center justify-center p-4">
            <div
                class="relative w-full max-w-md bg-white rounded-2xl shadow-xl transform transition-all duration-300 ease-in-out scale-100 opacity-100">

                <!-- Content -->
                <div class="p-8 text-center">
                    <!-- Success Icon -->
                    <div class="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                        <Icon name="mdi:check" class="text-4xl text-green-600" />
                    </div>

                    <!-- Success Message -->
                    <h2 class="text-2xl font-bold text-gray-900 font-montserrat mb-4">
                        Order Placed Successfully!
                    </h2>

                    <p class="text-gray-600 font-lato mb-6 leading-relaxed">
                        Thank you for choosing Bread Winners! We have received your order and will contact you soon to
                        confirm the details.
                    </p>

                    <!-- Additional Info -->
                    <div class="bg-blue-50 rounded-lg p-4 mb-6">
                        <div class="flex items-start space-x-3">
                            <Icon name="mdi:information" class="text-blue-600 text-xl mt-0.5 flex-shrink-0" />
                            <div class="text-left">
                                <h3 class="font-semibold text-blue-900 font-montserrat text-sm">What's Next?</h3>
                                <p class="text-sm text-blue-700 font-lato mt-1">
                                    We'll prepare your delicious bread and contact you when it's ready for {{
                                        orderData?.deliveryType === 'delivery' ? 'delivery' : 'pickup' }}.
                                </p>
                            </div>
                        </div>
                    </div>

                    <!-- Thank You Message -->
                    <div class="mb-6">
                        <p class="text-lg font-semibold text-primary-blue font-montserrat">
                            Thank you for patronizing Bread Winners! 🍞
                        </p>
                    </div>

                    <!-- Action Button -->
                    <button @click="continueShopping"
                        class="w-full px-6 py-3 bg-primary-blue text-white rounded-full font-semibold hover:bg-blue-700 transition-colors font-montserrat">
                        <Icon name="mdi:shopping" class="mr-2" />
                        Continue Shopping
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
interface OrderData {
    name: string
    phone: string
    email: string
    deliveryType: 'delivery' | 'pickup'
    address: string
    deliveryNotes: string
}

// Props
const props = defineProps<{
    orderData?: OrderData
}>()

// Emits
const emit = defineEmits<{
    continue: []
}>()

// Methods
const continueShopping = () => {
    emit('continue')
}
</script>

<style scoped></style>

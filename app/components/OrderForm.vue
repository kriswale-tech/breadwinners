<template>
    <!-- Modal Backdrop -->
    <div v-if="isOpen" class="fixed inset-0 z-50 overflow-hidden"
        :class="isOpen ? 'pointer-events-auto' : 'pointer-events-none'">
        <div class="absolute inset-0 bg-black/50 transition-opacity duration-300"
            :class="isOpen ? 'opacity-100' : 'opacity-0'" @click="closeModal"></div>

        <!-- Modal Content -->
        <div class="absolute inset-0 flex items-center justify-center p-4">
            <div class="relative w-full max-w-2xl bg-white rounded-2xl shadow-xl transform transition-all duration-300 ease-in-out max-h-[90vh] overflow-y-auto"
                :class="isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'">

                <!-- Header -->
                <div class="flex items-center justify-between p-6 border-b">
                    <h2 class="text-2xl font-semibold font-montserrat">Complete Your Order</h2>
                    <button @click="closeModal"
                        class="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-gray-200 transition-colors">
                        <Icon name="mdi:close" class="text-xl" />
                    </button>
                </div>

                <!-- Form Content -->
                <form @submit.prevent="submitOrder" class="p-6 space-y-6">
                    <!-- Customer Information -->
                    <div class="space-y-4">
                        <h3 class="text-lg font-semibold text-gray-900 font-montserrat">Customer Information</h3>

                        <!-- Name Field -->
                        <div>
                            <label for="name" class="block text-sm font-medium text-gray-700 font-lato mb-2">
                                Full Name <span class="text-red-500">*</span>
                            </label>
                            <input id="name" v-model="form.name" type="text" required
                                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-colors font-lato"
                                placeholder="Enter your full name" :class="{ 'border-red-500': errors.name }" />
                            <p v-if="errors.name" class="mt-1 text-sm text-red-600 font-lato">{{ errors.name }}</p>
                        </div>

                        <!-- Phone Number Field -->
                        <div>
                            <label for="phone" class="block text-sm font-medium text-gray-700 font-lato mb-2">
                                Phone Number <span class="text-red-500">*</span>
                            </label>
                            <input id="phone" v-model="form.phone" type="tel" required
                                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-colors font-lato"
                                placeholder="Enter your phone number" :class="{ 'border-red-500': errors.phone }" />
                            <p v-if="errors.phone" class="mt-1 text-sm text-red-600 font-lato">{{ errors.phone }}</p>
                        </div>

                        <!-- Email Field -->
                        <div>
                            <label for="email" class="block text-sm font-medium text-gray-700 font-lato mb-2">
                                Email Address (Optional)
                            </label>
                            <input id="email" v-model="form.email" type="email"
                                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-colors font-lato"
                                placeholder="Enter your email address (optional)"
                                :class="{ 'border-red-500': errors.email }" />
                            <p v-if="errors.email" class="mt-1 text-sm text-red-600 font-lato">{{ errors.email }}</p>
                        </div>
                    </div>

                    <!-- Delivery Options -->
                    <div class="space-y-4">
                        <h3 class="text-lg font-semibold text-gray-900 font-montserrat">Delivery Options</h3>

                        <!-- Delivery Type Toggle -->
                        <div class="flex space-x-4">
                            <label class="flex items-center cursor-pointer">
                                <input v-model="form.deliveryType" type="radio" value="delivery" class="sr-only" />
                                <div class="flex items-center space-x-2">
                                    <div class="w-5 h-5 rounded-full border-2 flex items-center justify-center"
                                        :class="form.deliveryType === 'delivery' ? 'border-primary-blue bg-primary-blue' : 'border-gray-300'">
                                        <div v-if="form.deliveryType === 'delivery'"
                                            class="w-2 h-2 rounded-full bg-white"></div>
                                    </div>
                                    <span class="font-lato">Delivery</span>
                                </div>
                            </label>

                            <label class="flex items-center cursor-pointer">
                                <input v-model="form.deliveryType" type="radio" value="pickup" class="sr-only" />
                                <div class="flex items-center space-x-2">
                                    <div class="w-5 h-5 rounded-full border-2 flex items-center justify-center"
                                        :class="form.deliveryType === 'pickup' ? 'border-primary-blue bg-primary-blue' : 'border-gray-300'">
                                        <div v-if="form.deliveryType === 'pickup'"
                                            class="w-2 h-2 rounded-full bg-white"></div>
                                    </div>
                                    <span class="font-lato">Pickup</span>
                                </div>
                            </label>
                        </div>

                        <!-- Delivery Address (only show if delivery is selected) -->
                        <div v-if="form.deliveryType === 'delivery'" class="space-y-4">
                            <div>
                                <label for="address" class="block text-sm font-medium text-gray-700 font-lato mb-2">
                                    Delivery Address <span class="text-red-500">*</span>
                                </label>
                                <textarea id="address" v-model="form.address" required rows="3"
                                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-colors font-lato resize-none"
                                    placeholder="Enter your complete delivery address"
                                    :class="{ 'border-red-500': errors.address }"></textarea>
                                <p v-if="errors.address" class="mt-1 text-sm text-red-600 font-lato">{{ errors.address
                                    }}</p>
                            </div>

                            <div>
                                <label for="deliveryNotes"
                                    class="block text-sm font-medium text-gray-700 font-lato mb-2">
                                    Delivery Notes (Optional)
                                </label>
                                <textarea id="deliveryNotes" v-model="form.deliveryNotes" rows="2"
                                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-colors font-lato resize-none"
                                    placeholder="Any special delivery instructions..."></textarea>
                            </div>
                        </div>

                        <!-- Pickup Information (only show if pickup is selected) -->
                        <div v-if="form.deliveryType === 'pickup'" class="p-4 bg-blue-50 rounded-lg">
                            <div class="flex items-start space-x-3">
                                <Icon name="mdi:information" class="text-blue-600 text-xl mt-0.5" />
                                <div>
                                    <h4 class="font-semibold text-blue-900 font-montserrat">Pickup Information</h4>
                                    <p class="text-sm text-blue-700 font-lato mt-1">
                                        Your order will be ready for pickup at our bakery. We'll contact you when it's
                                        ready.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Order Summary -->
                    <div class="bg-gray-50 rounded-lg p-4">
                        <h3 class="text-lg font-semibold text-gray-900 font-montserrat mb-3">Order Summary</h3>
                        <div class="space-y-2">
                            <div v-for="item in orderStore.order" :key="item._id" class="flex justify-between text-sm">
                                <span class="font-lato">{{ item.name }} x{{ item.quantity }}</span>
                                <span class="font-montserrat">₵{{ (item.price * item.quantity).toFixed(2) }}</span>
                            </div>
                            <div class="border-t pt-2 mt-2">
                                <div class="flex justify-between font-semibold">
                                    <span class="font-montserrat">Total</span>
                                    <span class="font-montserrat text-primary-blue">₵{{ orderStore.totalPrice.toFixed(2)
                                        }}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Form Actions -->
                    <div class="flex flex-col sm:flex-row gap-4 pt-4">
                        <button type="button" @click="closeModal"
                            class="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-full font-semibold hover:bg-gray-50 transition-colors font-montserrat">
                            Cancel
                        </button>

                        <button type="submit" :disabled="isSubmitting"
                            class="flex-1 px-6 py-3 bg-primary-blue text-white rounded-full font-semibold hover:bg-blue-700 transition-colors font-montserrat disabled:opacity-50 disabled:cursor-not-allowed">
                            <span v-if="isSubmitting" class="flex items-center justify-center">
                                <Icon name="mdi:loading" class="animate-spin mr-2" />
                                Processing...
                            </span>
                            <span v-else class="flex items-center justify-center">
                                <Icon name="mdi:check" class="mr-2" />
                                Place Order
                            </span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
interface OrderFormData {
    name: string
    phone: string
    email?: string
    deliveryType: 'delivery' | 'pickup'
    address: string
    deliveryNotes: string
}

interface FormErrors {
    name?: string
    phone?: string
    email?: string
    address?: string
}

// Props
const props = defineProps<{
    isOpen: boolean
}>()

// Emits
const emit = defineEmits<{
    close: []
    orderPlaced: [orderData: OrderFormData]
}>()

// Store
const orderStore = useOrderStore()

// Form state
const form = ref<OrderFormData>({
    name: '',
    phone: '',
    email: '',
    deliveryType: 'delivery',
    address: '',
    deliveryNotes: ''
})

const errors = ref<FormErrors>({})
const isSubmitting = ref(false)

// Methods
const closeModal = () => {
    emit('close')
    resetForm()
}

const resetForm = () => {
    form.value = {
        name: '',
        phone: '',
        email: '',
        deliveryType: 'delivery',
        address: '',
        deliveryNotes: ''
    }
    errors.value = {}
    isSubmitting.value = false
}

const validateForm = (): boolean => {
    errors.value = {}
    let isValid = true

    // Validate name
    if (!form.value.name.trim()) {
        errors.value.name = 'Name is required'
        isValid = false
    }

    // Validate phone
    if (!form.value.phone.trim()) {
        errors.value.phone = 'Phone number is required'
        isValid = false
    } else if (!/^[0-9+\-\s()]+$/.test(form.value.phone)) {
        errors.value.phone = 'Please enter a valid phone number'
        isValid = false
    }

    // Validate email (only if provided)
    if (form.value.email && form.value.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) {
        errors.value.email = 'Please enter a valid email address'
        isValid = false
    }

    // Validate address if delivery is selected
    if (form.value.deliveryType === 'delivery' && !form.value.address.trim()) {
        errors.value.address = 'Delivery address is required'
        isValid = false
    }

    return isValid
}

const submitOrder = async () => {
    if (!validateForm()) {
        return
    }

    isSubmitting.value = true

    try {

        // items stringified into a formatted string for the message
        const items = orderStore.order.map(item => (`${item.name} x ${item.quantity} ---- Total: ₵${item.price * item.quantity}`)).join('\n') + '\n\nTotal: ₵' + orderStore.totalPrice.toFixed(2)

        const message = `
🍞 New Breadwinners Order 🍞

👤 Customer: ${form.value.name}
📞 Phone: ${form.value.phone}
📧 Email: ${form.value.email || 'N/A'}
🚗 Delivery Type: ${form.value.deliveryType}
📝 Delivery Notes: ${form.value.deliveryNotes || 'N/A'}
📍 Address: ${form.value.address || 'N/A'}

🛒 Items: \n${items}
`;
        console.log('orderPlaced', { message })
        const res = await $fetch('/api/order', {
            method: 'POST',
            body: { message, recipient: form.value.phone }
        }) as { success: boolean; data: any }

        // if (res.success) { emit('orderPlaced', { ...form.value }) }
        // else { alert("Failed to send order. Try again."); return }
        console.log('res', res)
        emit('orderPlaced', { ...form.value })


        // Close modal and clear basket
        closeModal()
        orderStore.clearOrder()

    } catch (error) {
        console.error('Error placing order:', error)
        alert('There was an error placing your order. Please try again.')
    } finally {
        isSubmitting.value = false
    }
}

// Watch for delivery type changes to clear address validation
watch(() => form.value.deliveryType, () => {
    if (errors.value.address) {
        delete errors.value.address
    }
})
</script>

<style scoped>
/* Custom radio button styles */
input[type="radio"]:checked+div {
    /* @apply border-primary-blue bg-primary-blue; */
}
</style>

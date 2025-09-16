<template>
    <button :class="buttonClasses" @click="$emit('click')">
        <NuxtImg src="/images/breadbasket.png" class="w-full h-full object-cover" alt="basket" />

        <!-- Basket Item Counter -->
        <div v-if="orderStore.itemCount > 0"
            class="absolute -top-1 -right-1 bg-primary-yellow text-primary-blue rounded-full min-w-6 h-6 flex items-center justify-center text-sm font-bold shadow-lg">
            {{ orderStore.itemCount > 99 ? '99+' : orderStore.itemCount }}
        </div>
    </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

// Props
const props = defineProps<{
    size?: 'sm' | 'md' | 'lg'
    variant?: 'default' | 'sticky'
}>()

const orderStore = useOrderStore()


// Emits
defineEmits<{
    click: []
}>()

// Computed classes based on size and variant
const buttonClasses = computed(() => {
    const baseClasses = 'relative hover:scale-105 transition-transform duration-200'

    // Size classes
    const sizeClasses = {
        sm: 'size-12',
        md: 'size-14',
        lg: 'size-16'
    }

    // Variant classes
    const variantClasses = {
        default: '',
        sticky: 'bg-white rounded-full shadow-lg border-2 border-primary-yellow p-2'
    }

    return [
        baseClasses,
        sizeClasses[props.size || 'md'],
        variantClasses[props.variant || 'default']
    ].join(' ')
})
</script>

<style scoped></style>

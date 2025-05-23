<template>
  <ProductCard 
    :product="product" 
    class="rounded-2xl bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-800 dark:to-neutral-900 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden w-64 h-96 border border-neutral-200/50 dark:border-neutral-700/50 group"
  >
    <template #action>
      <button class="bg-accent-500 text-white rounded-full px-4 py-2 text-sm font-medium hover:bg-accent-600 transition-all duration-200 hover:scale-105">
        Add to Cart
      </button>
    </template>
  </ProductCard>
</template>

<script setup lang="ts">
interface Product {
  name: string;
  description: string;
  price: number;
  image: string;
}

defineProps<{
  product: Product;
}>();
</script>
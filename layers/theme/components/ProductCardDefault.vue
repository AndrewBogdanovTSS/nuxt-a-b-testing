<template>
  <ProductCard 
    :product="product" 
    class="rounded-xl bg-white dark:bg-neutral-800 shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden w-64 h-96"
  >
    <template #action>
      <button class="bg-primary-500 text-white rounded-md px-3 py-1.5 text-sm font-medium hover:bg-primary-600 transition-colors duration-200">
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
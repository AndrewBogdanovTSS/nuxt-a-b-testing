<template>
  <div class="flex flex-col h-full">
    <div class="h-48 overflow-hidden">
      <img :src="product.image" :alt="product.name" class="w-full h-full object-cover">
    </div>
    <div class="p-4 flex flex-col gap-2 flex-grow">
      <h3 class="text-lg font-bold text-neutral-900 dark:text-neutral-50">{{ product.name }}</h3>
      <p class="text-sm text-neutral-600 dark:text-neutral-300 line-clamp-2">{{ product.description }}</p>
      <div class="mt-auto flex justify-between items-center">
        <span class="text-lg font-semibold text-primary-600 dark:text-primary-400">{{ formatPrice(product.price) }}</span>
        <slot name="action">
          <button class="bg-primary-500 text-white rounded-md px-3 py-1.5 text-sm font-medium hover:bg-primary-600 transition-colors duration-200">
            Add to Cart
          </button>
        </slot>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Product {
  name: string;
  description: string;
  price: number;
  image: string;
}

const props = withDefaults(defineProps<{
  product: Product;
}>(), {
  product: () => ({
    name: 'Product Name',
    description: 'Product Description',
    price: 0,
    image: 'https://images.pexels.com/photos/1667088/pexels-photo-1667088.jpeg?auto=compress&cs=tinysrgb&w=600'
  })
});

const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(price);
};
</script>
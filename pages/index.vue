<template>
  <div class="container mx-auto py-8 px-4">
    <h1 class="text-3xl font-bold text-center mb-8 text-neutral-900 dark:text-neutral-50">
      Product Showcase with Theme Switching
    </h1>
    
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-items-center">
      <template v-if="currentTheme === 'default'">
        <ProductCardDefault 
          v-for="product in products" 
          :key="product.id" 
          :product="product" 
        />
      </template>
      
      <template v-else-if="currentTheme === 'modern'">
        <ProductCardModern 
          v-for="product in products" 
          :key="product.id" 
          :product="product" 
        />
      </template>
    </div>
    
    <ThemeSwitcher />
  </div>
</template>

<script setup lang="ts">
import { useTheme } from '~/layers/experiments/composables/useTheme';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
}

const { currentTheme } = useTheme();

const products: Product[] = [
  {
    id: 1,
    name: 'Wireless Headphones',
    description: 'Premium noise-canceling wireless headphones with long battery life.',
    price: 249.99,
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 2,
    name: 'Smart Watch',
    description: 'Track your fitness and stay connected with this advanced smartwatch.',
    price: 199.99,
    image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 3,
    name: 'Laptop Stand',
    description: 'Ergonomic laptop stand for better posture and productivity.',
    price: 59.99,
    image: 'https://images.pexels.com/photos/5082579/pexels-photo-5082579.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 4,
    name: 'Wireless Charger',
    description: 'Fast wireless charging pad compatible with all Qi-enabled devices.',
    price: 39.99,
    image: 'https://images.pexels.com/photos/4526407/pexels-photo-4526407.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 5,
    name: 'Bluetooth Speaker',
    description: 'Portable speaker with immersive sound and waterproof design.',
    price: 129.99,
    image: 'https://images.pexels.com/photos/1279107/pexels-photo-1279107.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 6,
    name: 'Mechanical Keyboard',
    description: 'Premium mechanical keyboard with customizable RGB lighting.',
    price: 149.99,
    image: 'https://images.pexels.com/photos/1772123/pexels-photo-1772123.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 7,
    name: 'Backpack',
    description: 'Spacious backpack with laptop compartment and water bottle pocket.',
    price: 79.99,
    image: 'https://images.pexels.com/photos/1667088/pexels-photo-1667088.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 8,
    name: 'Wireless Mouse',
    description: 'Ergonomic wireless mouse with precise tracking and long battery life.',
    price: 49.99,
    image: 'https://images.pexels.com/photos/5082577/pexels-photo-5082577.jpeg?auto=compress&cs=tinysrgb&w=600'
  }
];
</script>